import React from 'react';
import cn from 'classnames';

import { IconButton } from '@alfalab/core-components-icon-button';
import { type VideoSettingsProps } from '@alfalab/core-components-video/components/controls/settings';
import { VideoIconButton } from '@alfalab/core-components-video/components/controls/video-icon-button';
import { VideoMenu } from '@alfalab/core-components-video/components/controls/video-menu';
import { MediaSlider } from '@alfalab/core-components-video/components/media-slider/component';
import { VideoProgressSlider } from '@alfalab/core-components-video/components/video-progress-slider/component';
import { PauseMIcon } from '@alfalab/icons-glyph/PauseMIcon';
import { PlayMIcon } from '@alfalab/icons-glyph/PlayMIcon';
import { Rewind15CcwMIcon } from '@alfalab/icons-glyph/Rewind15CcwMIcon';
import { Rewind15CwMIcon } from '@alfalab/icons-glyph/Rewind15CwMIcon';
import { SoundMIcon } from '@alfalab/icons-glyph/SoundMIcon';
import { SoundOffCompactMIcon } from '@alfalab/icons-glyph/SoundOffCompactMIcon';
import { FullScreenEnterLine24Icon } from '@alfalab/icons-glyph-26/FullScreenEnterLine24Icon';
import { FullScreenExitLine24Icon } from '@alfalab/icons-glyph-26/FullScreenExitLine24Icon';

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
        className,
    } = props;

    return (
        <div className={cn(styles.controls, className)}>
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
                            aria-label={isPlaying ? 'Пауза' : 'Воспроизвести'}
                            onClick={() => onPlaybackChange(!isPlaying)}
                            icon={isPlaying ? PauseMIcon : PlayMIcon}
                        />
                        <IconButton
                            aria-label='Перемотать вперёд'
                            onClick={onSkipForward}
                            icon={Rewind15CwMIcon}
                        />
                        <IconButton
                            aria-label='Перемотать назад'
                            onClick={onSkipBackward}
                            icon={Rewind15CcwMIcon}
                        />
                        <IconButton
                            aria-label={muted ? 'Включить звук' : 'Выключить звук'}
                            onClick={() => onMuteChange?.(!muted)}
                            icon={muted ? SoundOffCompactMIcon : SoundMIcon}
                        />
                        <MediaSlider
                            aria-label='Громкость'
                            max={1}
                            value={volume}
                            onChange={onVolumeChange}
                        />
                    </div>
                    <div className={styles.right}>
                        <IconButton
                            aria-label={
                                isFullscreen ? 'Выйти из полноэкранного режима' : 'На весь экран'
                            }
                            onClick={onFullscreenToggle}
                            icon={
                                isFullscreen ? FullScreenExitLine24Icon : FullScreenEnterLine24Icon
                            }
                        />
                        <VideoMenu {...settings} />
                    </div>
                </div>
            </div>
        </div>
    );
};
