import { DISSOLVE, FULL_CIRCLE, PARTICLES } from './constants';
import { type Rect } from './geometry';
import { displaceWithinBounds, type Point } from './interaction';
import { type Particle } from './model';

export type StepOffset = (
    particle: Particle,
    pointer: Point | undefined,
    x: number,
    y: number,
) => void;
type EmitPoint = (x: number, y: number, radius: number, opacity: number) => void;

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

/** Передаёт готовые точки по одной. Только тик передаёт шаг смещения; повторный кадр лишь читает модель. */
export function projectGroup(
    particles: Particle[],
    rect: Rect,
    edgeSpread: number,
    elapsed: number,
    progress: number,
    hoverScaleX: number,
    hoverScaleY: number,
    pointer: Point | undefined,
    stepOffset: StepOffset | undefined,
    emit: EmitPoint,
) {
    const centerX = rect.x + rect.width / 2;
    const centerY = rect.y + rect.height / 2;

    for (const particle of particles) {
        const { cloudX, cloudY, radius, phase, speed } = particle;
        const minX = rect.x - edgeSpread + radius;
        const maxX = rect.x + rect.width + edgeSpread - radius;
        const minY = rect.y + radius;
        const maxY = rect.y + rect.height - radius;
        const offsetX = (Math.sin(elapsed * speed + phase) - Math.sin(phase)) * particle.wobbleX;
        const offsetY =
            (Math.cos(elapsed * speed * PARTICLES.verticalSpeedRatio + phase) - Math.cos(phase)) *
            particle.wobbleY;
        const startX = clamp(rect.x + cloudX + offsetX, minX, maxX);
        const startY = clamp(rect.y + cloudY + offsetY, minY, maxY);

        stepOffset?.(particle, pointer, startX, startY);

        const delay = (particle.opacityPhase / FULL_CIRCLE) * DISSOLVE.stagger;
        const localProgress = clamp((progress - delay) / (1 - DISSOLVE.stagger), 0, 1);
        const visibility = 1 - localProgress * localProgress * (3 - 2 * localProgress);
        const twinkle = (Math.sin(elapsed * particle.opacitySpeed + particle.opacityPhase) + 1) / 2;
        const radiusScale = PARTICLES.twinkleRadiusMin + twinkle * (1 - PARTICLES.twinkleRadiusMin);
        const opacity =
            particle.opacity *
            (PARTICLES.opacity.multiplierMin +
                twinkle * (PARTICLES.opacity.multiplierMax - PARTICLES.opacity.multiplierMin)) *
            visibility;
        const x = displaceWithinBounds(startX, particle.pointerX * visibility, minX, maxX);
        const y = displaceWithinBounds(startY, particle.pointerY * visibility, minY, maxY);

        emit(
            centerX + (x - centerX) * hoverScaleX,
            centerY + (y - centerY) * hoverScaleY,
            radius * radiusScale,
            opacity,
        );
    }
}
