import { type RefObject, useEffect, useState } from 'react';

import { type FullscreenVideo } from '@alfalab/core-components-video/types';

export const useVideoFullscreen = ({
    playerRef,
    videoRef,
}: {
    playerRef: RefObject<HTMLDivElement>;
    videoRef: RefObject<FullscreenVideo>;
}) => {
    const [isFullscreen, setIsFullscreen] = useState(false);

    useEffect(() => {
        const player = playerRef.current;
        const video = videoRef.current;

        if (!player || !video) return undefined;

        const playerDocument = player.ownerDocument;
        const handleFullscreenChange = () => {
            setIsFullscreen(
                playerDocument.fullscreenElement === player ||
                    Boolean(video.webkitDisplayingFullscreen),
            );
        };

        playerDocument.addEventListener('fullscreenchange', handleFullscreenChange);
        video.addEventListener('webkitbeginfullscreen', handleFullscreenChange);
        video.addEventListener('webkitendfullscreen', handleFullscreenChange);

        return () => {
            playerDocument.removeEventListener('fullscreenchange', handleFullscreenChange);
            video.removeEventListener('webkitbeginfullscreen', handleFullscreenChange);
            video.removeEventListener('webkitendfullscreen', handleFullscreenChange);
        };
    }, [playerRef, videoRef]);

    const handleFullscreenToggle = async () => {
        const player = playerRef.current;
        const video = videoRef.current;

        if (!player || !video) return;

        const playerDocument = player.ownerDocument;

        try {
            if (video.webkitDisplayingFullscreen) {
                video.webkitExitFullscreen?.();
            } else if (playerDocument.fullscreenElement === player) {
                await playerDocument.exitFullscreen();
            } else if (player.requestFullscreen) {
                await player.requestFullscreen();
            } else {
                video.webkitEnterFullscreen?.();
            }
        } catch {
            // Браузер может отклонить запрос. Состояние обновляется по событиям fullscreen.
        }
    };

    return { isFullscreen, handleFullscreenToggle };
};
