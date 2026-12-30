import { type Ref, type RefObject } from 'react';

import { type PLAYBACK_RATES } from '@alfalab/core-components-video/constants';

export interface FullscreenVideo extends HTMLVideoElement {
    webkitRequestFullscreen?: () => Promise<void> | void;
    webkitSupportsFullscreen?: boolean;
    webkitDisplayingFullscreen?: boolean;
    webkitEnterFullscreen?: () => void;
    webkitExitFullscreen?: () => void;
}

export type PlaybackRate = (typeof PLAYBACK_RATES)[number];

export type SkipSeconds = 5 | 10 | 15 | 20;

export type SkipDirection = 'forward' | 'backward';

export interface VideoRefProps {
    videoRef: RefObject<HTMLVideoElement>;
}

export interface VideoProps {
    /**
     * Ссылка на видео или плейлист
     */
    src: string;
    /**
     * Название видео
     */
    title?: string;
    /**
     * Автовоспроизведение
     */
    autoplay?: boolean;
    /**
     * Зацикленное воспроизведение
     */
    loop?: boolean;
    /**
     * Полноэкранный режим
     */
    // fullScreen?: boolean;
    /**
     * Воспроизведение со звуком. Если true, то autoplay будет игнорироваться. Ограничения браузера.
     */
    defaultMuted?: boolean;
    /**
     * Тип источника воспроизводимого видео native/hls
     */
    sourceType?: 'native' | 'hls';
    /**
     * Превью картинка
     */
    preview?: string;
    /**
     * Шаг перемотки вперед в секундах
     * @default  15
     */
    skipForward?: SkipSeconds;
    /**
     * Шаг перемотки назад в секундах
     * @default  15
     */
    skipBackward?: SkipSeconds;
    /**
     * Ориентация видео horizontal/vertical
     * @default  'horizontal'
     */
    orientation?: 'horizontal' | 'vertical';
    /**
     *
     */
    className?: string;
    wrapperRef?: Ref<HTMLDivElement>;
    /**
     * С какого времени начать воспроизведение видео в секундах
     * @default 0
     */
    startTime?: number;
}
