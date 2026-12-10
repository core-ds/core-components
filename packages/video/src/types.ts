export interface FullscreenVideo extends HTMLVideoElement {
    webkitRequestFullscreen?: () => Promise<void> | void;
    webkitSupportsFullscreen?: boolean;
    webkitDisplayingFullscreen?: boolean;
    webkitEnterFullscreen?: () => void;
    webkitExitFullscreen?: () => void;
}
