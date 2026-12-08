import { subscribeAnimationFrame } from '../animation';

import {
    CANVAS,
    COLOR_SYNC_INTERVAL,
    DEFAULT_TRANSITION_MS,
    FONT,
    FULL_CIRCLE,
    MILLISECONDS_PER_SECOND,
    PARTICLES,
    POINTER,
} from './constants';
import { projectGroup, type StepOffset } from './frame';
import { type Rect } from './geometry';
import { type Point, updatePointerOffset } from './interaction';
import { createParticleGroups, type Particle } from './model';

type Mode = 'text' | 'element';

/** Контур строки со скруглениями; arcTo поддерживается и в iOS 14. */
const createParticleMask = (rect: Rect, borderRadius: number, edgeSpread: number): Path2D => {
    const path = new Path2D();
    const x = rect.x - edgeSpread;
    const { y, height } = rect;
    const width = rect.width + edgeSpread * 2;
    const radius = Math.min(borderRadius, width / 2, height / 2);

    if (!radius) {
        path.rect(x, y, width, height);

        return path;
    }

    path.moveTo(x + radius, y);
    path.arcTo(x + width, y, x + width, y + height, radius);
    path.arcTo(x + width, y + height, x, y + height, radius);
    path.arcTo(x, y + height, x, y, radius);
    path.arcTo(x, y, x + width, y, radius);
    path.closePath();

    return path;
};

/** Рисует облако и прерываемое растворение частиц вне React. */
export class ParticleEngine {
    private rects: Rect[] = [];

    private layoutKey = '';

    private particles: Particle[][] = [];

    private unsubscribe: (() => void) | undefined;

    private elapsed = 0;

    private colorSyncElapsed = 0;

    private scaleX = 1;

    private scaleY = 1;

    private fontSize: number = FONT.base;

    private masks: Path2D[] = [];

    private color = '';

    private borderRadius = 0;

    private left = 0;

    private top = 0;

    private playing = false;

    private pointer: Point | undefined;

    private localPointer: Point = { x: 0, y: 0 };

    private pointerSettling = false;

    private pointerResponse = 0;

    private hoverExpansion = 0;

    private expandOnHover = true;

    private repelParticlesOnHover = true;

    private progress = 0;

    private target = 0;

    private transitionUpdatedAt = 0;

    private settledCallback?: () => void;

    private get edgeSpread() {
        return this.mode === 'text' ? PARTICLES.textEdgeSpread : 0;
    }

    constructor(
        private canvas: HTMLCanvasElement,
        private context: CanvasRenderingContext2D,
        private mode: Mode = 'text',
    ) {
        if (mode === 'element') {
            // Прозрачный запас под hover не меняет размеры содержимого и не растёт по кадрам.
            this.canvas.style.width = `calc(100% + ${POINTER.expansion * 2}px)`;
            this.canvas.style.height = `calc(100% + ${POINTER.expansion * 2}px)`;
            this.canvas.style.left = `${-POINTER.expansion}px`;
            this.canvas.style.top = `${-POINTER.expansion}px`;
        }
    }

    /** Получает оформление из хука; чтения DOM в цикле движения нет. */
    configure(borderRadius: number, fontSize: number = FONT.base) {
        this.fontSize = fontSize;
        this.borderRadius = this.mode === 'text' ? Math.max(0, borderRadius) : 0;
    }

    /** Обновляет цвет без неявной отрисовки. */
    syncColor() {
        const color =
            this.canvas.ownerDocument.defaultView?.getComputedStyle(this.canvas).color || '';

        if (color === this.color) return false;
        this.color = color;

        return true;
    }

    redraw() {
        this.composeFrame();
    }

    /** Дожидается последнего нарисованного кадра текущего перехода, а не времени таймера. */
    whenSettled(callback: () => void) {
        if (this.progress === this.target || !this.rects.length) {
            callback();
        } else {
            this.settledCallback = callback;
        }

        return () => {
            if (this.settledCallback === callback) this.settledCallback = undefined;
        };
    }

    /** Меняет реакции на мышь независимо, сохраняя узор и плавный возврат частиц. */
    setInteraction(expandOnHover: boolean, repelParticlesOnHover: boolean) {
        this.expandOnHover = expandOnHover;
        this.repelParticlesOnHover = repelParticlesOnHover;
        if (!expandOnHover && !repelParticlesOnHover) this.clearPointer();
    }

    /** Переводит координаты мыши в систему canvas, включая CSS-масштабирование и переносы строк. */
    setPointer(clientX: number, clientY: number) {
        if (
            !this.playing ||
            this.target === 1 ||
            !this.rects.length ||
            (!this.expandOnHover && !this.repelParticlesOnHover)
        )
            return;
        const bounds = this.canvas.getBoundingClientRect();

        if (!bounds.width || !bounds.height) return;
        this.pointer = {
            x:
                this.left +
                ((clientX - bounds.left) * this.canvas.width) / (bounds.width * this.scaleX),
            y:
                this.top +
                ((clientY - bounds.top) * this.canvas.height) / (bounds.height * this.scaleY),
        };
    }

    clearPointer() {
        this.pointer = undefined;
    }

    layout(rectangles: Rect[]) {
        const rects = rectangles.filter(({ width, height }) => width > 0 && height > 0);
        const dpr = this.canvas.ownerDocument.defaultView?.devicePixelRatio || 1;
        const layoutKey = JSON.stringify([rects, this.fontSize, this.borderRadius, dpr]);

        // Замена текста без изменения геометрии не сбрасывает движение и реакцию на курсор.
        if (layoutKey === this.layoutKey) {
            if (this.syncColor()) this.redraw();

            return;
        }
        this.layoutKey = layoutKey;

        this.rects = rects;
        this.clearPointer();
        this.masks = rects.map((rect) =>
            createParticleMask(rect, this.borderRadius, this.edgeSpread),
        );
        if (!rects.length) {
            this.particles = [];
            this.redraw();
            this.updateSubscription();

            return;
        }

        this.left = Math.min(...rects.map((rect) => rect.x)) - this.edgeSpread - POINTER.expansion;
        this.top = Math.min(...rects.map((rect) => rect.y)) - POINTER.expansion;
        const width =
            Math.max(...rects.map((rect) => rect.x + rect.width)) +
            this.edgeSpread +
            POINTER.expansion -
            this.left;
        const height =
            Math.max(...rects.map((rect) => rect.y + rect.height)) + POINTER.expansion - this.top;
        const scale = Math.min(
            dpr * CANVAS.supersampling,
            CANVAS.maxScale,
            CANVAS.side / width,
            CANVAS.side / height,
            Math.sqrt(CANVAS.pixels / (width * height)),
        );
        const pixelWidth = Math.max(1, Math.floor(width * scale));
        const pixelHeight = Math.max(1, Math.floor(height * scale));

        this.scaleX = pixelWidth / width;
        this.scaleY = pixelHeight / height;
        if (this.canvas.width !== pixelWidth) this.canvas.width = pixelWidth;
        if (this.canvas.height !== pixelHeight) this.canvas.height = pixelHeight;
        if (this.mode === 'text') {
            this.canvas.style.width = `${width}px`;
            this.canvas.style.height = `${height}px`;
            this.canvas.style.left = `${this.left}px`;
            this.canvas.style.top = `${this.top}px`;
        }

        this.particles = createParticleGroups(rects, this.fontSize, this.edgeSpread, this.mode);
        this.syncColor();
        // Изменение размера очищает буфер: рисуем сразу, даже когда следующий тик ещё не наступил.
        this.redraw();
        this.updateSubscription();
    }

    /** Продолжает переход из текущего положения, в том числе при быстром обратном клике. */
    setOpen(open: boolean) {
        const target = open ? 1 : 0;

        if (open) this.clearPointer();
        if (this.target !== target) {
            this.settledCallback = undefined;
            this.target = target;
            this.transitionUpdatedAt =
                this.canvas.ownerDocument.defaultView?.performance.now() || 0;
        }
        if (!this.playing) this.progress = this.target;
        this.redraw();
        this.updateSubscription();
    }

    /** Вне экрана и при reduced motion фиксирует конечное состояние без фонового цикла. */
    setPlaying(playing: boolean) {
        if (!playing) {
            this.clearPointer();
            this.progress = this.target;
            if (this.playing) {
                this.hoverExpansion = 0;
                this.pointerSettling = false;
                for (const group of this.particles) {
                    for (const point of group) {
                        point.pointerX = 0;
                        point.pointerY = 0;
                    }
                }
            }
        }
        this.playing = playing;
        this.syncColor();
        this.redraw();
        this.updateSubscription();
    }

    destroy() {
        this.settledCallback = undefined;
        this.stopTicker();
    }

    private stopTicker() {
        this.unsubscribe?.();
        this.unsubscribe = undefined;
    }

    private updateSubscription() {
        const needed =
            this.playing &&
            this.rects.length > 0 &&
            (this.target === 0 || this.progress !== this.target);

        if (!needed) {
            this.stopTicker();
        } else if (!this.unsubscribe) {
            this.unsubscribe = subscribeAnimationFrame(this.tick, this.needsFullRate);
        }
        if (this.settledCallback && (this.progress === this.target || !this.rects.length)) {
            const callback = this.settledCallback;

            this.settledCallback = undefined;
            callback();
        }
    }

    private needsFullRate = () =>
        this.progress !== this.target ||
        Boolean(this.pointer) ||
        this.pointerSettling ||
        this.hoverExpansion > 0;

    private tick = (seconds: number, timestamp: number) => {
        this.elapsed += seconds;
        this.colorSyncElapsed += seconds;
        if (this.colorSyncElapsed >= COLOR_SYNC_INTERVAL) {
            this.colorSyncElapsed %= COLOR_SYNC_INTERVAL;
            this.syncColor();
        }
        // Первый шаг начинается с нажатия, а не с предыдущего кадра фонового движения.
        const transitionSeconds = Math.min(
            seconds,
            Math.max(0, (timestamp - this.transitionUpdatedAt) / MILLISECONDS_PER_SECOND),
        );
        const step = (transitionSeconds * MILLISECONDS_PER_SECOND) / DEFAULT_TRANSITION_MS;

        this.transitionUpdatedAt = timestamp;

        if (this.progress < this.target)
            this.progress = Math.min(this.target, this.progress + step);
        if (this.progress > this.target)
            this.progress = Math.max(this.target, this.progress - step);
        this.advanceHover(seconds);
        this.composeFrame(this.stepPointer);
        this.updateSubscription();
    };

    private stepPointer: StepOffset = (particle, pointer, startX, startY) => {
        if (updatePointerOffset(particle, pointer, startX, startY, this.pointerResponse)) {
            this.pointerSettling = true;
        }
    };

    private paintParticle = (x: number, y: number, radius: number, opacity: number) => {
        this.context.globalAlpha = opacity;
        this.context.beginPath();
        this.context.arc(x, y, radius, 0, FULL_CIRCLE);
        this.context.fill();
    };

    private advanceHover(seconds: number) {
        this.pointerSettling = false;
        this.pointerResponse = 1 - Math.exp(-seconds / POINTER.responseSeconds);
        const targetExpansion = this.pointer && this.expandOnHover ? POINTER.expansion : 0;

        this.hoverExpansion += (targetExpansion - this.hoverExpansion) * this.pointerResponse;
        if (Math.abs(targetExpansion - this.hoverExpansion) < POINTER.precision)
            this.hoverExpansion = targetExpansion;
    }

    private composeFrame(stepOffset?: StepOffset) {
        const { context } = this;
        // Мягкий разгон и торможение оболочки, без изменения отклика отдельных частиц.
        const hoverProgress = this.hoverExpansion / POINTER.expansion;
        const expansion =
            POINTER.expansion * hoverProgress * hoverProgress * (3 - 2 * hoverProgress);

        context.setTransform(1, 0, 0, 1, 0, 0);
        context.clearRect(0, 0, this.canvas.width, this.canvas.height);
        if (!this.color || !this.masks.length || this.progress === 1) return;
        context.fillStyle = this.color;

        this.rects.forEach((rect, index) => {
            const hoverScaleX = 1 + (2 * expansion) / (rect.width + 2 * this.edgeSpread);
            const hoverScaleY = 1 + (2 * expansion) / rect.height;
            const centerX = rect.x + rect.width / 2;
            const centerY = rect.y + rect.height / 2;

            const pointer = stepOffset && this.repelParticlesOnHover ? this.pointer : undefined;

            if (pointer) {
                this.localPointer.x = centerX + (pointer.x - centerX) / hoverScaleX;
                this.localPointer.y = centerY + (pointer.y - centerY) / hoverScaleY;
            }
            context.save();
            // Маску растягиваем вокруг центра каждой строки, но сами круги не масштабируем.
            context.setTransform(
                this.scaleX * hoverScaleX,
                0,
                0,
                this.scaleY * hoverScaleY,
                (centerX * (1 - hoverScaleX) - this.left) * this.scaleX,
                (centerY * (1 - hoverScaleY) - this.top) * this.scaleY,
            );
            context.clip(this.masks[index]);
            context.setTransform(
                this.scaleX,
                0,
                0,
                this.scaleY,
                -this.left * this.scaleX,
                -this.top * this.scaleY,
            );
            projectGroup(
                this.particles[index],
                rect,
                this.edgeSpread,
                this.elapsed,
                this.progress,
                hoverScaleX,
                hoverScaleY,
                pointer ? this.localPointer : undefined,
                stepOffset,
                this.paintParticle,
            );
            context.restore();
        });
    }
}
