import React, {
    forwardRef,
    type KeyboardEvent,
    type MouseEvent,
    useMemo,
    useRef,
    useState,
} from 'react';
import { mergeRefs } from 'react-merge-refs';
import cn from 'classnames';

import { Typography } from '@alfalab/core-components-typography';
import { Controls } from '@alfalab/core-components-video/components/controls/controls';
import { RewindIndicator } from '@alfalab/core-components-video/components/controls/rewind-indicator';
import { PlaybackState } from '@alfalab/core-components-video/components/playback-state';
import { NORMAL_PLAYBACK_RATE, VOLUME_STEP } from '@alfalab/core-components-video/constants';
import { useCursorIdle } from '@alfalab/core-components-video/hooks/use-cursor-idle';
import { useDelayedLoading } from '@alfalab/core-components-video/hooks/use-delayed-loading';
import { useVideoFullscreen } from '@alfalab/core-components-video/hooks/use-video-fullscreen';
import { useVideoProgress } from '@alfalab/core-components-video/hooks/use-video-progress';
import { useVideoSource } from '@alfalab/core-components-video/hooks/use-video-source';
import { useVideoVolume } from '@alfalab/core-components-video/hooks/use-video-volume';
import { VideoErrorIcon } from '@alfalab/core-components-video/icons/video-error-icon';
import {
    type FullscreenVideo,
    type PlaybackRate,
    type SkipSeconds,
    type VideoProps,
} from '@alfalab/core-components-video/types';
import { useFocus } from '@alfalab/hooks';

import styles from './index.module.css';

const DEFAULT_SKIP_SECONDS: SkipSeconds = 15;
const SINGLE_CLICK_DELAY_MS = 250;

export const Video = forwardRef<HTMLVideoElement, VideoProps>((props, forwardedRef) => {
    const {
        src,
        title,
        autoplay = false,
        loop = false,
        startTime = 0,
        defaultMuted,
        sourceType,
        preview,
        skipForward = DEFAULT_SKIP_SECONDS,
        skipBackward = DEFAULT_SKIP_SECONDS,
        orientation = 'horizontal',
        className,
        wrapperRef,
    } = props;
    const videoRef = useRef<FullscreenVideo>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [playbackRate, setPlaybackRate] = useState<PlaybackRate>(NORMAL_PLAYBACK_RATE);
    const playerRef = useRef<HTMLDivElement>(null);
    const [hasStarted, setHasStarted] = useState(false);
    const clickTimeoutRef = useRef<ReturnType<typeof setTimeout>>();
    const [focused] = useFocus(playerRef, 'keyboard');

    const mergedVideoRef = useMemo(
        () => mergeRefs<HTMLVideoElement>([videoRef, forwardedRef]),
        [forwardedRef],
    );

    const mergedPlayerRef = useMemo(
        () => mergeRefs<HTMLDivElement>([playerRef, wrapperRef]),
        [wrapperRef],
    );

    const { isFullscreen, handleFullscreenToggle } = useVideoFullscreen({ playerRef, videoRef });

    const {
        handleVideoVolumeChange,
        handleVolumeControlChange,
        handleMuteChange,
        isMuted,
        volume,
    } = useVideoVolume({ videoRef, defaultMuted });

    const {
        isError,
        isLoading,
        handleWaiting,
        handleCanPlay,
        handleError,
        levels,
        selectedLevel,
        handleQualityChange,
    } = useVideoSource({ videoRef, sourceType, src });

    const showLoader = useDelayedLoading(isLoading);
    const showPlaybackState = !isError && (!isPlaying || showLoader);

    const {
        duration,
        buffer,
        currentTime,
        handleSeek,
        handleProgress,
        handleCurrentTimeUpdate,
        handleDurationChange,
        handleLoadedMetadata,
        handleEmptied,
        handleSkip,
        currentDirection,
    } = useVideoProgress({
        videoRef,
        startTime,
    });

    const {
        isIdle,
        controlsVisible,
        handleActivity,
        handleMouseLeave,
        handleFocus,
        clearKeyboardFocus,
    } = useCursorIdle();

    const handlePlaybackChange = (value: boolean) => {
        if (value) {
            videoRef.current?.play().catch((error: unknown) => {
                if (
                    error instanceof DOMException &&
                    (error.name === 'AbortError' || error.name === 'NotAllowedError')
                ) {
                    return;
                }

                handleError();
            });

            return;
        }
        videoRef.current?.pause();
    };

    const handleVideoEmptied = () => {
        handleEmptied();
        setIsPlaying(false);
        setHasStarted(false);
    };

    const handlePlaybackRateChange = (rate: PlaybackRate) => {
        const video = videoRef.current;

        if (!video) return;

        video.defaultPlaybackRate = rate;
        video.playbackRate = rate;
        setPlaybackRate(rate);
    };

    const handleKeydown = (event: KeyboardEvent<HTMLDivElement>) => {
        const { target, code } = event;

        if (!(target instanceof Element)) return;

        if (event.ctrlKey || event.metaKey || event.altKey) return;

        if (code.startsWith('Arrow') && target.closest('input')) {
            handleActivity();

            return;
        }

        if (code === 'Space' && target.closest('button, input[type="radio"]')) return;

        switch (event.code) {
            case 'Space':
                if (!event.repeat) handlePlaybackChange(!isPlaying);
                break;
            case 'ArrowLeft':
                handleSkip('backward', skipBackward);
                break;
            case 'ArrowRight':
                handleSkip('forward', skipForward);
                break;
            case 'ArrowDown':
                handleVolumeControlChange(Math.max(0, volume - VOLUME_STEP));
                break;
            case 'ArrowUp':
                handleVolumeControlChange(Math.min(1, volume + VOLUME_STEP));
                break;
            case 'KeyK':
                handlePlaybackChange(!isPlaying);
                break;
            case 'KeyM':
                handleMuteChange(!isMuted);
                break;
            case 'KeyF':
                handleFullscreenToggle().then();
                break;
            default:
                return;
        }

        handleActivity();
        event.preventDefault();
    };

    const handlePlayerClick = (event: MouseEvent<HTMLDivElement>) => {
        const { target, currentTarget, detail } = event;

        handleActivity();

        if (target !== currentTarget && target !== videoRef.current) return;

        event.currentTarget.focus({ preventScroll: true });

        clearTimeout(clickTimeoutRef.current);

        if (detail === 1) {
            clickTimeoutRef.current = setTimeout(() => {
                handlePlaybackChange(!isPlaying);
            }, SINGLE_CLICK_DELAY_MS);
        }
    };

    const handlePlayerDoubleClick = (event: MouseEvent<HTMLDivElement>) => {
        const { target, currentTarget } = event;

        if (target !== currentTarget && target !== videoRef.current) return;

        clearTimeout(clickTimeoutRef.current);
        handleFullscreenToggle().then();
    };

    return (
        // eslint-disable-next-line jsx-a11y/no-static-element-interactions
        <div
            onKeyDown={handleKeydown}
            // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
            tabIndex={0}
            onClick={handlePlayerClick}
            className={cn(
                styles.player,
                styles[orientation],
                {
                    [styles.focused]: focused,
                    [styles.cursorIdle]: isIdle,
                    [styles.controlsVisible]: controlsVisible,
                },
                className,
            )}
            ref={mergedPlayerRef}
            onDoubleClick={handlePlayerDoubleClick}
            onFocus={handleFocus}
            onBlur={clearKeyboardFocus}
            onPointerDown={clearKeyboardFocus}
            onMouseMove={handleActivity}
            onMouseLeave={handleMouseLeave}
        >
            {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
            <video
                ref={mergedVideoRef}
                onWaiting={handleWaiting}
                onCanPlay={handleCanPlay}
                onPlay={() => setIsPlaying(true)}
                onPlaying={() => setHasStarted(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                onError={handleError}
                muted={isMuted}
                autoPlay={autoplay}
                className={styles.video}
                onProgress={handleProgress}
                onDurationChange={handleDurationChange}
                onTimeUpdate={handleCurrentTimeUpdate}
                loop={loop}
                onVolumeChange={handleVideoVolumeChange}
                onLoadedMetadata={handleLoadedMetadata}
                onEmptied={handleVideoEmptied}
            />
            <div className={styles.overlay}>
                {!hasStarted && preview && (
                    <div className={styles.preview}>
                        <img src={preview} alt='Обложка видео' />
                    </div>
                )}
                {isError && (
                    <div className={styles.unloadWrapper}>
                        <VideoErrorIcon />
                    </div>
                )}
                {!isError && title && (
                    <div className={styles.title}>
                        <Typography.Text view='primary-small' color='static-primary-light'>
                            {title}
                        </Typography.Text>
                    </div>
                )}
                {showPlaybackState && (
                    <PlaybackState
                        className={styles.playbackState}
                        playbackState={showLoader ? 'loading' : 'playing'}
                    />
                )}
                <div className={styles.bottom}>
                    {/* TODO: Добавить анимацию на появление индикатора */}
                    {currentDirection && (
                        <RewindIndicator
                            className={cn(styles.rewindIndicators, styles[currentDirection])}
                            direction={currentDirection}
                            seconds={currentDirection === 'forward' ? skipForward : skipBackward}
                        />
                    )}
                    {!isError && (
                        <Controls
                            className={styles.controls}
                            isPlaying={isPlaying}
                            isLoading={isLoading}
                            onPlaybackChange={handlePlaybackChange}
                            buffer={buffer}
                            duration={duration}
                            currentTime={currentTime}
                            updateCurrentTime={handleSeek}
                            isFullscreen={isFullscreen}
                            onFullscreenToggle={handleFullscreenToggle}
                            onVolumeChange={handleVolumeControlChange}
                            volume={isMuted ? 0 : volume}
                            muted={isMuted}
                            onMuteChange={handleMuteChange}
                            onSkipForward={() => handleSkip('forward', skipForward)}
                            onSkipBackward={() => handleSkip('backward', skipBackward)}
                            settings={{
                                playbackRate,
                                onPlaybackRateChange: handlePlaybackRateChange,
                                levels,
                                selectedLevel,
                                onQualityChange: handleQualityChange,
                            }}
                            orientation={orientation}
                        />
                    )}
                </div>
            </div>
        </div>
    );
});
