import React, { useRef, useState } from 'react';
import cn from 'classnames';

import { IconButtonResponsive } from '@alfalab/core-components-icon-button';
import { ChooseSpeed } from '@alfalab/core-components-video/components/controls/choose-speed';
import { MediaSlider } from '@alfalab/core-components-video/components/media-slider/component';
import { VideoProgressSlider } from '@alfalab/core-components-video/components/video-progress-slider/component';
import { useOutsideClick } from '@alfalab/core-components-video/hooks/use-outside-click';
import { type Speeds } from '@alfalab/core-components-video/types';
import DotsHorizontalMIcon from '@alfalab/icons-glyph/DotsHorizontalMIcon';
import PauseCompactMIcon from '@alfalab/icons-glyph/PauseCompactMIcon';
import PlayCompactMIcon from '@alfalab/icons-glyph/PlayCompactMIcon';
import Rewind15CcwMIcon from '@alfalab/icons-glyph/Rewind15CcwMIcon';
import Rewind15CwMIcon from '@alfalab/icons-glyph/Rewind15CwMIcon';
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
    onSkipForward?: () => void;
    onSkipBackward?: () => void;
    playbackRate: Speeds;
    onSetPlaybackRate: (rate: Speeds) => void;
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
        onSkipForward,
        onSkipBackward,
        playbackRate,
        onSetPlaybackRate,
    } = props;

    const speedsRef = useRef<HTMLDivElement>(null);
    const speedsButtonRef = useRef<HTMLButtonElement>(null);
    const [speedsOpen, setSpeedsOpen] = useState(false);

    useOutsideClick(speedsRef, () => setSpeedsOpen(false), speedsOpen, [speedsButtonRef]);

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
            <IconButtonResponsive onClick={onSkipForward} icon={Rewind15CwMIcon} />
            <IconButtonResponsive onClick={onSkipBackward} icon={Rewind15CcwMIcon} />
            <IconButtonResponsive
                size={24}
                type='button'
                aria-label='Скорость воспроизведения'
                aria-expanded={speedsOpen}
                icon={DotsHorizontalMIcon}
                onClick={() => setSpeedsOpen((prev) => !prev)}
                ref={speedsButtonRef}
            />

            {speedsOpen && (
                <div ref={speedsRef}>
                    <ChooseSpeed
                        playbackRate={playbackRate}
                        onSetPlaybackRate={onSetPlaybackRate}
                    />
                </div>
            )}
        </div>
    );
};
