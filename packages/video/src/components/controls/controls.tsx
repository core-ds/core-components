import React from 'react';
import cn from 'classnames';

import { IconButton } from '@alfalab/core-components-icon-button';
import { Typography } from '@alfalab/core-components-typography';
import { type VideoSettingsProps } from '@alfalab/core-components-video/components/controls/settings';
import { VideoIconButton } from '@alfalab/core-components-video/components/controls/video-icon-button';
import { VideoMenu } from '@alfalab/core-components-video/components/controls/video-menu';
import { Volume } from '@alfalab/core-components-video/components/controls/volume';
import { VideoProgressSlider } from '@alfalab/core-components-video/components/video-progress-slider/component';
import { FullscreenExitMIcon } from '@alfalab/icons-glyph/FullscreenExitMIcon';
import { PauseMIcon } from '@alfalab/icons-glyph/PauseMIcon';
import { PipExitMIcon } from '@alfalab/icons-glyph/PipExitMIcon';
import { PlayMIcon } from '@alfalab/icons-glyph/PlayMIcon';
import { Rewind15CcwMIcon } from '@alfalab/icons-glyph/Rewind15CcwMIcon';
import { Rewind15CwMIcon } from '@alfalab/icons-glyph/Rewind15CwMIcon';

import styles from './index.module.css';

interface ControlsProps {
    isPlaying: boolean;
    isLoading: boolean;
    onPlaybackChange: (value: boolean) => void;
    buffer: number;
    duration: number;
    currentTime: number;
    updateCurrentTime: (value: number) => void;
    isFullscreen: boolean;
    onFullscreenToggle: () => Promise<void>;
    volume: number;
    muted?: boolean;
    onMuteChange?: (value: boolean) => void;
    onVolumeChange?: (value: number) => void;
    onSkipForward?: () => void;
    onSkipBackward?: () => void;
    settings: VideoSettingsProps;
    title?: string;
    className?: string;
}

export const Controls = (props: ControlsProps) => {
    const {
        isPlaying,
        isLoading,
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
        title,
        className,
    } = props;

    return (
        <div className={cn(styles.controls, className)}>
            <div className={styles.title}>
                {title && (
                    <Typography.Text view='primary-small' color='static-primary-light'>
                        {title}
                    </Typography.Text>
                )}
            </div>
            <VideoIconButton
                icon={isPlaying ? PauseMIcon : PlayMIcon}
                className={styles.playButton}
                aria-label={isPlaying ? 'Пауза' : 'Воспроизвести'}
                size={72}
                loading={isLoading}
                onClick={() => onPlaybackChange(!isPlaying)}
            />

            <div className={styles.bottom}>
                <VideoProgressSlider
                    duration={duration}
                    buffer={buffer}
                    currentPosition={currentTime}
                    updateCurrentTime={updateCurrentTime}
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
        </div>
    );
};
