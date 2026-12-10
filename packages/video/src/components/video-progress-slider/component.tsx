import React from 'react';

import { MediaSlider } from '../media-slider/component';

import styles from './index.module.css';

interface VideoProgressSliderProps {
    duration: number;
    currentPosition: number;
    buffer?: number;
    disabled?: boolean;
    updateCurrentTime?: (value: number) => void;
}

export const VideoProgressSlider: React.FC<VideoProgressSliderProps> = ({
    duration,
    currentPosition,
    buffer = 0,
    disabled,
    updateCurrentTime,
}) => {
    const bufferPercent =
        Number.isFinite(duration) && duration > 0
            ? Math.max(0, Math.min(100, (buffer / duration) * 100))
            : 0;

    return (
        <div className={styles.wrapper}>
            <div className={styles.buffer} style={{ width: `${bufferPercent}%` }} />
            <MediaSlider
                aria-label='Прогресс видео'
                className={styles.slider}
                max={duration}
                value={currentPosition}
                disabled={disabled}
                onChange={updateCurrentTime}
            />
        </div>
    );
};
