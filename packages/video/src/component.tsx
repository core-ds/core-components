import React, { useRef, useState } from 'react';
import cn from 'classnames';

import { Spinner } from '@alfalab/core-components-spinner';
import { Controls } from '@alfalab/core-components-video/components/controls/controls';
import { useVideoFullscreen } from '@alfalab/core-components-video/hooks/use-video-fullscreen';
import { useVideoProgress } from '@alfalab/core-components-video/hooks/use-video-progress';
import { useVideoSource } from '@alfalab/core-components-video/hooks/use-video-source';
import { useVideoVolume } from '@alfalab/core-components-video/hooks/use-video-volume';
import { VideoErrorIcon } from '@alfalab/core-components-video/icons/video-error-icon';
import { type FullscreenVideo } from '@alfalab/core-components-video/types';

import styles from './index.module.css';

export interface VideoProps {
    /**
     * Ссылка на видео или плейлист
     */
    src: string;
    /**
     * Название видео
     */
    // videoName?: string;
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
}

export const Video = (props: VideoProps) => {
    const {
        src,
        // videoName = '',
        autoplay = false,
        loop = false,
        // fullScreen = false,
        startFromTime = 0,
        defaultMuted,
        sourceType,
    } = props;
    const videoRef = useRef<FullscreenVideo>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const playerRef = useRef<HTMLDivElement>(null);

    const { isFullscreen, handleFullscreenToggle } = useVideoFullscreen({ playerRef, videoRef });

    const {
        handleVideoVolumeChange,
        handleVolumeControlChange,
        handleMuteChange,
        isMuted,
        volume,
    } = useVideoVolume({ videoRef, defaultMuted });

    const { isError, isLoading, handleWaiting, handleCanPlay, handleError } = useVideoSource({
        videoRef,
        sourceType,
        src,
    });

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
    };

    return (
        <div
            className={cn(styles.player, { [styles.loading]: isLoading, [styles.error]: isError })}
            ref={playerRef}
        >
            <div className={styles.unloadWrapper}>
                {isError && <VideoErrorIcon />}
                {isLoading && <Spinner visible={true} preset={24} colors='inverted' />}
            </div>
            {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
            <video
                ref={videoRef}
                onWaiting={handleWaiting}
                onCanPlay={handleCanPlay}
                onPlay={() => setIsPlaying(true)}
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
                    isPlaying={isPlaying}
                    onPlaybackChange={handlePlaybackChange}
                    className={styles.controls}
                    buffer={buffer}
                    duration={duration}
                    currentTime={currentTime}
                    updateCurrentTime={handleSeek}
                    fullScreen={isFullscreen}
                    onFullScreenClick={handleFullscreenToggle}
                    onVolumeChange={handleVolumeControlChange}
                    volume={isMuted ? 0 : volume}
                    muted={isMuted}
                    onMuteChange={handleMuteChange}
                />
            )}
        </div>
    );
};
