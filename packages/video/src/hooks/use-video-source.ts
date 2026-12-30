import { useEffect, useRef, useState } from 'react';
import HLS from 'hls.js';

import { AUTO_QUALITY_LEVEL } from '@alfalab/core-components-video/constants';
import { type VideoProps, type VideoRefProps } from '@alfalab/core-components-video/types';

const HLS_MIME_TYPES = ['application/vnd.apple.mpegURL', 'audio/mpegurl'];
const BACK_BUFFER_LENGTH_SECONDS = 30;

type VideoSourceStatus = 'loading' | 'ready' | 'error';

type UseVideoSourceProps = VideoRefProps & Pick<VideoProps, 'src' | 'sourceType'>;

export const useVideoSource = ({ src, videoRef, sourceType }: UseVideoSourceProps) => {
    const [status, setStatus] = useState<VideoSourceStatus>('loading');
    const [levels, setLevels] = useState<HLS['levels']>([]);
    const [selectedLevel, setSelectedLevel] = useState(AUTO_QUALITY_LEVEL);
    const hlsRef = useRef<HLS | null>(null);

    const handleQualityChange = (index: number) => {
        const hls = hlsRef.current;

        if (!hls || (index !== AUTO_QUALITY_LEVEL && !levels[index])) return;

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
        setSelectedLevel(AUTO_QUALITY_LEVEL);

        const isHls = sourceType ? sourceType === 'hls' : /\.m3u8(?:[?#]|$)/i.test(src);

        if (!isHls) {
            videoEl.src = src;
        } else if (HLS.isSupported()) {
            const hls = new HLS({
                enableWorker: true,
                lowLatencyMode: true,
                backBufferLength: BACK_BUFFER_LENGTH_SECONDS,
                startLevel: AUTO_QUALITY_LEVEL,
            });

            hlsRef.current = hls;

            const syncLevels = () => {
                setLevels(hls.levels);
                setSelectedLevel(hls.manualLevel);
            };

            hls.on(HLS.Events.MANIFEST_PARSED, syncLevels);
            hls.on(HLS.Events.LEVELS_UPDATED, syncLevels);

            hls.on(HLS.Events.ERROR, (_, data) => {
                /** TODO: Добавить обработку разных состояний ошибок */
                if (data.fatal) {
                    handleError();
                }
            });

            hls.on(HLS.Events.LEVEL_SWITCHED, () => {
                setSelectedLevel(hls.manualLevel);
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
