import { type RefObject, useEffect, useRef, useState } from 'react';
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
    const [selectedLevel, setSelectedLevel] = useState(-1);
    const hlsRef = useRef<HLS | null>(null);

    const handleQualityChange = (index: number) => {
        const hls = hlsRef.current;

        if (!hls || (index !== -1 && !levels[index])) return;

        hls.nextLevel = index;
        setSelectedLevel(index);
    };

    const handleError = () => setStatus('error');

    const handleWaiting = () => setStatus((current) => (current === 'error' ? current : 'loading'));

    const handleCanPlay = () => setStatus((current) => (current === 'error' ? current : 'ready'));

    useEffect(() => {
        const videoEl = videoRef.current;

        if (!videoEl) return undefined;

        setStatus('loading');
        setLevels([]);
        setSelectedLevel(-1);

        const isHls = sourceType ? sourceType === 'hls' : /\.m3u8(?:[?#]|$)/i.test(src);

        if (!isHls) {
            videoEl.src = src;
        } else if (HLS.isSupported()) {
            const hls = new HLS({
                enableWorker: true,
                lowLatencyMode: true,
                backBufferLength: 30,
                startLevel: -1,
                preserveManualLevelOnError: true,
            });

            hlsRef.current = hls;

            const syncLevels = () => {
                setLevels(hls.levels);
                setSelectedLevel(hls.manualLevel);
            };

            hls.on(HLS.Events.MANIFEST_PARSED, syncLevels);
            hls.on(HLS.Events.LEVELS_UPDATED, syncLevels);

            hls.on(HLS.Events.ERROR, (_event, data) => {
                if (data.fatal) {
                    handleError();
                }
            });

            hls.loadSource(src);
            hls.attachMedia(videoEl);
        } else if (HLS_MIME_TYPES.some((type) => videoEl.canPlayType(type))) {
            videoEl.src = src;
        } else {
            handleError();
        }

        return () => {
            hlsRef.current?.destroy();
            hlsRef.current = null;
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
        selectedLevel,
        handleQualityChange,
    };
};
