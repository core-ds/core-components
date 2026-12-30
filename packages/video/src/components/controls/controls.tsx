import React from 'react';
import cn from 'classnames';

import { IconButton } from '@alfalab/core-components-icon-button';
import { Typography } from '@alfalab/core-components-typography';
import { type VideoSettingsProps } from '@alfalab/core-components-video/components/controls/settings';
import { VideoMenu } from '@alfalab/core-components-video/components/controls/video-menu';
import {
    Volume,
    type VolumeProps,
} from '@alfalab/core-components-video/components/controls/volume';
import {
    VideoProgressSlider,
    type VideoProgressSliderProps,
} from '@alfalab/core-components-video/components/video-progress-slider/component';
import { VideoTime } from '@alfalab/core-components-video/components/video-time';
import { type VideoProps } from '@alfalab/core-components-video/types';
import { FullscreenExitMIcon } from '@alfalab/icons-glyph/FullscreenExitMIcon';
import { PauseMIcon } from '@alfalab/icons-glyph/PauseMIcon';
import { PipExitMIcon } from '@alfalab/icons-glyph/PipExitMIcon';
import { PlayMIcon } from '@alfalab/icons-glyph/PlayMIcon';
import { Rewind15CcwMIcon } from '@alfalab/icons-glyph/Rewind15CcwMIcon';
import { Rewind15CwMIcon } from '@alfalab/icons-glyph/Rewind15CwMIcon';

import styles from './index.module.css';

interface ControlsProps extends VolumeProps, Omit<VideoProgressSliderProps, 'disabled'> {
    isPlaying: boolean;
    isLoading: boolean;
    onPlaybackChange: (value: boolean) => void;
    isFullscreen: boolean;
    onFullscreenToggle: () => Promise<void>;
    settings: VideoSettingsProps;
    orientation: NonNullable<VideoProps['orientation']>;
    className?: string;
}

export const Controls = (props: ControlsProps) => {
    const {
        isPlaying,
        buffer,
        duration,
        currentTime,
        updateCurrentTime,
        isFullscreen,
        onFullscreenToggle,
        volume,
        onVolumeChange,
        muted,
        onMuteChange,
        onSkipForward,
        onSkipBackward,
        onPlaybackChange,
        settings,
        orientation,
        className,
    } = props;

    return (
        <div className={cn(styles.controls, styles[orientation], className)}>
            {orientation === 'vertical' && (
                <div className={styles.videoTime}>
                    <VideoTime value={currentTime} />
                    <VideoTime value={duration} />
                </div>
            )}
            <VideoProgressSlider
                duration={duration}
                buffer={buffer}
                currentTime={currentTime}
                updateCurrentTime={updateCurrentTime}
                onSkipForward={onSkipForward}
                onSkipBackward={onSkipBackward}
            />
            <div className={styles.controlsRow}>
                <div className={styles.left}>
                    <IconButton
                        size={40}
                        aria-label={isPlaying ? 'Пауза' : 'Воспроизвести'}
                        onClick={() => onPlaybackChange(!isPlaying)}
                        icon={isPlaying ? PauseMIcon : PlayMIcon}
                    />
                    <IconButton
                        size={40}
                        aria-label='Перемотать назад'
                        onClick={onSkipBackward}
                        icon={Rewind15CcwMIcon}
                    />
                    <IconButton
                        size={40}
                        aria-label='Перемотать вперёд'
                        onClick={onSkipForward}
                        icon={Rewind15CwMIcon}
                    />
                    <Volume
                        volume={volume}
                        muted={muted}
                        onMuteChange={onMuteChange}
                        onVolumeChange={onVolumeChange}
                    />
                </div>
                {orientation === 'horizontal' && (
                    <div className={styles.videoTime}>
                        <VideoTime value={currentTime} />
                        <Typography.Text view='primary-small' color='static-primary-light'>
                            {' / '}
                        </Typography.Text>
                        <VideoTime value={duration} />
                    </div>
                )}
                <div className={styles.right}>
                    <VideoMenu {...settings} />
                    <IconButton
                        size={40}
                        aria-label={
                            isFullscreen ? 'Выйти из полноэкранного режима' : 'На весь экран'
                        }
                        onClick={onFullscreenToggle}
                        icon={isFullscreen ? FullscreenExitMIcon : PipExitMIcon}
                    />
                </div>
            </div>
        </div>
    );
};
