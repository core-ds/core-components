import { type RefObject, type SyntheticEvent, useState } from 'react';

import { type VideoProps } from '@alfalab/core-components-video/component';

export const useVideoProgress = ({
    videoRef,
    startFromTime = 0,
}: {
    videoRef: RefObject<HTMLVideoElement>;
    startFromTime?: VideoProps['startFromTime'];
}) => {
    const [buffer, setBuffer] = useState(0);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);

    const handleProgress = () => {
        const video = videoRef.current;

        if (!video?.buffered.length) {
            setBuffer(0);

            return;
        }

        const bufferedEnd = video.buffered.end(video.buffered.length - 1);

        setBuffer(bufferedEnd);
    };

    const handleSeek = (value: number) => {
        const video = videoRef.current;

        if (!video || !Number.isFinite(duration) || duration <= 0 || !Number.isFinite(value))
            return;

        const nextTime = Math.max(0, Math.min(value, duration));

        video.currentTime = nextTime;
        setCurrentTime(nextTime);
    };

    const handleDurationChange = (event: SyntheticEvent<HTMLVideoElement>) => {
        setDuration(event.currentTarget.duration);
    };

    const handleCurrentTimeUpdate = (event: SyntheticEvent<HTMLVideoElement>) => {
        setCurrentTime(event.currentTarget.currentTime);
    };

    const handleLoadedMetadata = (event: SyntheticEvent<HTMLVideoElement>) => {
        const video = event.currentTarget;
        const videoDuration = video.duration;

        if (!Number.isFinite(videoDuration)) {
            setCurrentTime(video.currentTime);

            return;
        }

        const initialTime = Number.isFinite(startFromTime) ? startFromTime : 0;

        video.currentTime = Math.max(0, Math.min(initialTime, videoDuration));
        setCurrentTime(video.currentTime);
    };
    /**
     * Сбрасывает прогресс при очистке/изменении источника
     */
    const handleEmptied = () => {
        setDuration(0);
        setCurrentTime(0);
        setBuffer(0);
    };

    const handleSkip = (direction: 'forward' | 'backward', value: number) => {
        const video = videoRef.current;

        if (!video || !Number.isFinite(duration) || duration <= 0 || !Number.isFinite(value))
            return;

        const nextTime =
            direction === 'forward'
                ? Math.min(video.currentTime + value, duration)
                : Math.max(video.currentTime - value, 0);

        video.currentTime = nextTime;
        setCurrentTime(nextTime);
    };

    return {
        buffer,
        duration,
        currentTime,
        handleProgress,
        handleSeek,
        handleDurationChange,
        handleCurrentTimeUpdate,
        handleLoadedMetadata,
        handleEmptied,
        handleSkip,
    };
};
