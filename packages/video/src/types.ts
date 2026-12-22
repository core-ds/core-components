import { type PLAYBACK_RATES } from '@alfalab/core-components-video/constants';

export interface FullscreenVideo extends HTMLVideoElement {
    webkitRequestFullscreen?: () => Promise<void> | void;
    webkitSupportsFullscreen?: boolean;
    webkitDisplayingFullscreen?: boolean;
    webkitEnterFullscreen?: () => void;
    webkitExitFullscreen?: () => void;
}

export type PlaybackRate = (typeof PLAYBACK_RATES)[number];
