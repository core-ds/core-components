import React, { type KeyboardEvent } from 'react';

import { MediaSlider } from '../media-slider/component';

import styles from './index.module.css';

export interface VideoProgressSliderProps {
    duration: number;
    currentTime: number;
    buffer: number;
    disabled?: boolean;
    updateCurrentTime: (value: number) => void;
    onSkipForward?: () => void;
    onSkipBackward?: () => void;
}

export const VideoProgressSlider: React.FC<VideoProgressSliderProps> = ({
    duration,
    currentTime,
    buffer = 0,
    disabled,
    updateCurrentTime,
    onSkipForward,
    onSkipBackward,
}) => {
    const bufferPercent =
        Number.isFinite(duration) && duration > 0
            ? Math.max(0, Math.min(100, (buffer / duration) * 100))
            : 0;
    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        const { key } = event;

        switch (key) {
            case 'ArrowLeft':
                onSkipBackward?.();
                break;
            case 'ArrowRight':
                onSkipForward?.();
                break;
            default:
                return;
        }
        event.preventDefault();
    };

    return (
        <div className={styles.wrapper}>
            <div className={styles.buffer} style={{ width: `${bufferPercent}%` }} />
            <MediaSlider
                aria-label='Прогресс видео'
                className={styles.slider}
                max={duration}
                value={currentTime}
                disabled={disabled}
                onChange={updateCurrentTime}
                onKeyDown={handleKeyDown}
            />
        </div>
    );
};
