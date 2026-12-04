import React from 'react';
import cn from 'classnames';

import { IconButtonResponsive } from '@alfalab/core-components-icon-button';
import { Slider } from '@alfalab/core-components-slider';
import { VideoProgressSlider } from '@alfalab/core-components-video/components/video-progress-slider/component';
import PauseCompactMIcon from '@alfalab/icons-glyph/PauseCompactMIcon';
import PlayCompactMIcon from '@alfalab/icons-glyph/PlayCompactMIcon';

import styles from './index.module.css';

interface ControlsProps {
    isPlaying: boolean;
    setPlaying: (value: boolean) => void;
    buffer: number;
    duration: number;
    className?: string;
}

export const Controls = (props: ControlsProps) => {
    const { isPlaying, setPlaying, buffer, duration, className } = props;
    const bufferPercent = Number.isFinite(duration) && duration > 0 ? (buffer / duration) * 100 : 0;

    return (
        <div className={cn(styles.controls, className)}>
            <IconButtonResponsive
                icon={isPlaying ? PauseCompactMIcon : PlayCompactMIcon}
                className={styles.play_button}
                type='button'
                onClick={() => {
                    setPlaying(!isPlaying);
                }}
                view='primary'
                transparentBg={true}
            />
            <VideoProgressSlider max={duration} buffer={bufferPercent} value={0} />
        </div>
    );
};
