import React, { forwardRef, useMemo, useRef, useState } from 'react';
import { mergeRefs } from 'react-merge-refs';
import cn from 'classnames';

import { Controls } from '@alfalab/core-components-video/components/controls/controls';
import { useVideoFullscreen } from '@alfalab/core-components-video/hooks/use-video-fullscreen';
import { useVideoProgress } from '@alfalab/core-components-video/hooks/use-video-progress';
import { useVideoSource } from '@alfalab/core-components-video/hooks/use-video-source';
import { useVideoVolume } from '@alfalab/core-components-video/hooks/use-video-volume';
import { VideoErrorIcon } from '@alfalab/core-components-video/icons/video-error-icon';
import { type FullscreenVideo, type PlaybackRate } from '@alfalab/core-components-video/types';

import styles from './index.module.css';

export interface VideoProps {
    /**
     * Ссылка на видео или плейлист
     */
    src: string;
    /**
     * Название видео
     */
    title?: string;
    /**
     * Автовоспроизведение
     */
    autoplay?: boolean;
    /**
     * Зацикленное воспроизведение
     */
    loop?: boolean;
    /**
     * Полноэкранный режим
     */
    // fullScreen?: boolean;
    /**
     * С какого времени начать воспроизведение видео
     */
    startFromTime?: number;
    /**
     * Воспроизведение со звуком. Если true, то autoplay будет игнорироваться. Ограничения браузера.
     */
    defaultMuted?: boolean;
    /**
     * Тип источника воспроизводимого видео native/hls
     */
    sourceType?: 'native' | 'hls';
    /**
     * Превью картинка
     */
    preview?: string;
    /**
     * Шаг перемотки вперед
     */
    skipForward?: 5 | 10 | 15 | 20;
    /**
     * Шаг перемотки назад
     */
    skipBackward?: 5 | 10 | 15 | 20;
    /**
     * Ориентация видео horizontal/vertical
     */
    orientation?: 'horizontal' | 'vertical';
    /**
     *
     */
    className?: string;
    wrapperRef?: React.Ref<HTMLDivElement>;
}

export const Video = forwardRef<HTMLVideoElement, VideoProps>((props: VideoProps, forwardedRef) => {
    const {
        src,
        title,
        autoplay = false,
        loop = false,
        // fullScreen = false,
        startFromTime = 0,
        defaultMuted,
        sourceType,
        preview,
        skipForward = 15,
        skipBackward = 15,
        orientation = 'horizontal',
        className,
        wrapperRef,
    } = props;
    const videoRef = useRef<FullscreenVideo>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [playbackRate, setPlaybackRate] = useState<PlaybackRate>(1);
    const playerRef = useRef<HTMLDivElement>(null);
    const [hasStarted, setHasStarted] = useState(false);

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
    } = useVideoProgress({
        videoRef,
        startFromTime,
    });

    const handlePlaybackChange = (value: boolean) => {
        if (value) {
            videoRef.current?.play().catch();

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

    return (
        <div className={cn(styles.player, styles[orientation], className)} ref={mergedPlayerRef}>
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
            {!isError && (
                <Controls
                    title={title}
                    isPlaying={isPlaying}
                    isLoading={isLoading}
                    onPlaybackChange={handlePlaybackChange}
                    className={styles.controls}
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
                />
            )}
        </div>
    );
});
