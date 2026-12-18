import { type AVAILABLE_SPEEDS } from '@alfalab/core-components-video/constants';

export interface FullscreenVideo extends HTMLVideoElement {
    webkitRequestFullscreen?: () => Promise<void> | void;
    webkitSupportsFullscreen?: boolean;
    webkitDisplayingFullscreen?: boolean;
    webkitEnterFullscreen?: () => void;
    webkitExitFullscreen?: () => void;
}

export type Speeds = (typeof AVAILABLE_SPEEDS)[number];
