import { type SyntheticEvent, useState } from 'react';

import {
    type SkipDirection,
    type SkipSeconds,
    type VideoProps,
    type VideoRefProps,
} from '@alfalab/core-components-video/types';

type UseVideoProgressProps = VideoRefProps & Partial<Pick<VideoProps, 'startTime'>>;

const SKIP_INDICATOR_DURATION_MS = 500;

export const useVideoProgress = ({ videoRef, startTime = 0 }: UseVideoProgressProps) => {
    const [buffer, setBuffer] = useState(0);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const [currentDirection, setCurrentDirection] = useState<SkipDirection | null>(null);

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

        const initialTime = Number.isFinite(startTime) ? startTime : 0;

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

    const handleSkip = (direction: SkipDirection, value: SkipSeconds) => {
        const video = videoRef.current;

        if (!video || !Number.isFinite(duration) || duration <= 0 || !Number.isFinite(value))
            return;

        const nextTime =
            direction === 'forward'
                ? Math.min(video.currentTime + value, duration)
                : Math.max(video.currentTime - value, 0);

        video.currentTime = nextTime;
        setCurrentTime(nextTime);

        switch (direction) {
            case 'forward':
                setCurrentDirection(direction);
                break;
            case 'backward':
                setCurrentDirection(direction);
                break;
            default:
                break;
        }

        setTimeout(() => {
            setCurrentDirection(null);
        }, SKIP_INDICATOR_DURATION_MS);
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
        currentDirection,
    };
};
