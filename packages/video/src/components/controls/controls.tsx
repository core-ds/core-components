import React from 'react';
import cn from 'classnames';

import { IconButtonResponsive } from '@alfalab/core-components-icon-button';
import { MediaSlider } from '@alfalab/core-components-video/components/media-slider/component';
import { VideoProgressSlider } from '@alfalab/core-components-video/components/video-progress-slider/component';
import PauseCompactMIcon from '@alfalab/icons-glyph/PauseCompactMIcon';
import PlayCompactMIcon from '@alfalab/icons-glyph/PlayCompactMIcon';
import SoundMIcon from '@alfalab/icons-glyph/SoundMIcon';
import SoundOffCompactMIcon from '@alfalab/icons-glyph/SoundOffCompactMIcon';
import FullScreenEnterLine24Icon from '@alfalab/icons-glyph-26/FullScreenEnterLine24Icon';
import FullScreenExitLine24Icon from '@alfalab/icons-glyph-26/FullScreenExitLine24Icon';

import styles from './index.module.css';

interface ControlsProps {
    isPlaying: boolean;
    onPlaybackChange: (value: boolean) => void;
    buffer: number;
    duration: number;
    currentTime: number;
    updateCurrentTime: (value: number) => void;
    fullScreen: boolean;
    onFullScreenClick: () => Promise<void>;
    className?: string;
    volume: number;
    muted?: boolean;
    onMuteChange?: (value: boolean) => void;
    onVolumeChange?: (value: number) => void;
}

export const Controls = (props: ControlsProps) => {
    const {
        isPlaying,
        onPlaybackChange,
        buffer,
        duration,
        currentTime,
        updateCurrentTime,
        fullScreen,
        onFullScreenClick,
        className,
        volume,
        onVolumeChange,
        muted,
        onMuteChange,
    } = props;

    return (
        <div className={cn(styles.controls, className)}>
            <IconButtonResponsive
                icon={isPlaying ? PauseCompactMIcon : PlayCompactMIcon}
                className={styles.play_button}
                type='button'
                onClick={() => {
                    onPlaybackChange(!isPlaying);
                }}
                view='primary'
                transparentBg={true}
            />
            <VideoProgressSlider
                duration={duration}
                buffer={buffer}
                currentPosition={currentTime}
                updateCurrentTime={updateCurrentTime}
            />
            <br />
            <MediaSlider aria-label='Громкость' max={1} value={volume} onChange={onVolumeChange} />
            <IconButtonResponsive
                onClick={() => onMuteChange?.(!muted)}
                icon={muted ? SoundOffCompactMIcon : SoundMIcon}
            />
            <IconButtonResponsive
                onClick={onFullScreenClick}
                icon={fullScreen ? FullScreenExitLine24Icon : FullScreenEnterLine24Icon}
            />
        </div>
    );
};
