import { type CSSProperties, type ReactNode } from 'react';
import {
    type AnimationDirection,
    type AnimationEventCallback,
    type AnimationEventName,
    type AnimationEvents,
    type AnimationItem,
} from 'lottie-web/build/player/lottie_light';

export type LottieDataState = 'ok' | 'error' | 'loading';

export interface LottieProps {
    dataTestId?: string;

    /**
     * Воспроизведение анимации по-умолчанию
     * @default true
     */
    defaultPlay?: boolean;
    /**
     * Воспроизведение анимации
     */
    play?: boolean;
    /**
     * Обработчик изменения воспроизведения анимации
     */
    onPlayChange?: (nextPlay: boolean) => void;
    /**
     * Обработчик завершения анимации
     */
    onComplete?: () => void;
    /**
     * Скорость воспроизведения анимации
     */
    speed?: number;
    /**
     * Начальный кадр воспроизведения анимации
     */
    startFrame?: number;
    /**
     * Конечный кадр воспроизведения анимации
     */
    endFrame?: number;
    /**
     * Обработчик изменения кадра
     */
    onFrameChange?: (nextFrame: number) => void;
    /**
     * Число итераций анимации. 0 - бесконечное
     * @default 0
     */
    iterations?: number;
    /**
     * Обработчик изменения итерации анимации
     */
    onIterationChange?: (nextIteration: number) => void;
    /**
     * Направление воспроизведения анимации
     */
    direction?: AnimationDirection;
    /**
     * Источник анимации
     */
    src?: string;
    /**
     * Анимация
     */
    data?: unknown;
    /**
     * Плейсхолдер анимации
     */
    placeholder?: (dataState: Extract<LottieDataState, 'loading' | 'error'>) => ReactNode;
    /**
     * Режим масштабирования анимации
     * @default fill
     */
    scale?: 'fit' | 'fill';
    /**
     * Размер анимации
     */
    size?: Pick<
        CSSProperties,
        'width' | 'height' | 'minWidth' | 'minHeight' | 'maxWidth' | 'maxHeight'
    >;
    /**
     * Дополнительный класс
     */
    className?: string;
    /**
     * Callback, вызываемый при успешной загрузке лотти
     */
    onLoadingSuccess?: () => void;
    /**
     * Callback, вызываемый при ошибке загрузки лотти
     */
    onLoadingError?: () => void;
}

export type { AnimationDirection };

export interface AnimationData {
    /**
     * In point - начальный кадр анимации
     */
    ip: number;
    /**
     * Out point - конечный кадр анимации
     */
    op: number;
}

export interface LottieAnimationItem extends Omit<AnimationItem, 'renderer'> {
    _cbs?: unknown[] & {
        [P in AnimationEventName]?: Array<AnimationEventCallback<AnimationEvents[P]>>;
    };
    animationData?: AnimationData;
    renderer: {
        svgElement: SVGSVGElement;
    };
}
