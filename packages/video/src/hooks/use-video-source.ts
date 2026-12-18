import { type RefObject, useEffect, useState } from 'react';
import HLS from 'hls.js';

import { type VideoProps } from '@alfalab/core-components-video/component';

const HLS_MIME_TYPES = ['application/vnd.apple.mpegURL', 'audio/mpegurl'];

type VideoSourceStatus = 'loading' | 'ready' | 'error';

interface UseVideoSourceProps extends Pick<VideoProps, 'src' | 'sourceType'> {
    videoRef: RefObject<HTMLVideoElement>;
}

export const useVideoSource = ({ src, videoRef, sourceType }: UseVideoSourceProps) => {
    const [status, setStatus] = useState<VideoSourceStatus>('loading');
    const [levels, setLevels] = useState<HLS['levels']>([]);

    const handleError = () => setStatus('error');

    const handleWaiting = () => setStatus((current) => (current === 'error' ? current : 'loading'));

    const handleCanPlay = () => setStatus((current) => (current === 'error' ? current : 'ready'));

    useEffect(() => {
        const videoEl = videoRef.current;

        if (!videoEl) return undefined;

        setStatus('loading');

        let hls: HLS | undefined;

        const isHls = sourceType ? sourceType === 'hls' : /\.m3u8(?:[?#]|$)/i.test(src);

        if (!isHls) {
            videoEl.src = src;
        } else if (HLS.isSupported()) {
            hls = new HLS({
                enableWorker: true,
                lowLatencyMode: true,
                backBufferLength: 30,
                startLevel: -1,
            });

            hls.on(HLS.Events.MANIFEST_PARSED, (_, data) => {
                setLevels(data.levels);
            });

            hls.on(HLS.Events.ERROR, (_event, data) => {
                if (data.fatal) {
                    handleError();
                }
            });

            hls.on(HLS.Events.LEVEL_SWITCHED, (_event, { level }) => {
                const currentLevel = hls?.levels[level];

                return currentLevel;
                // console.log(`${currentLevel?.height}p`);
            });

            hls.loadSource(src);
            hls.attachMedia(videoEl);
        } else if (HLS_MIME_TYPES.some((type) => videoEl.canPlayType(type))) {
            videoEl.src = src;
        } else {
            handleError();
        }

        return () => {
            hls?.destroy();
            videoEl.removeAttribute('src');
            videoEl.load();
        };
    }, [src, sourceType, videoRef]);

    return {
        isLoading: status === 'loading',
        isError: status === 'error',
        handleError,
        handleCanPlay,
        handleWaiting,
        levels,
    };
};
