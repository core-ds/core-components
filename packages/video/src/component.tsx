import React, { useEffect, useRef, useState } from 'react';
import HLS from 'hls.js';

import { Controls } from '@alfalab/core-components-video/components/layers/controls';

import styles from './index.module.css';

const HLS_MIME_TYPES = ['application/vnd.apple.mpegURL', 'audio/mpegurl'];

export interface VideoProps {
    /**
     * Ссылка на видео или плейлист
     */
    src: string;
    /**
     * Название видео
     */
    videoName?: string;
    /**
     * Автовоспроизведение
     */
    autoplay?: boolean;
    /**
     * Зацикленность
     */
    loop?: boolean;
    /**
     * Полноэкранный режим
     */
    fullScreen?: boolean;
}

export const Video = (props: VideoProps) => {
    const { src, videoName = '', autoplay = false, loop = false, fullScreen = false } = props;
    const videoRef = useRef<HTMLVideoElement>(null);
    const hlsRef = useRef<HLS | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [playing, setPlaying] = useState(false);
    const [buffer, setBuffer] = useState(0);
    const [duration, setDuration] = useState(0);

    const handleWaiting = () => setIsLoading(false);
    const handleCanplay = () => setIsLoading(true);

    const handleSetPlaying = (value: boolean) => {
        if (value) {
            setPlaying(value);
            videoRef.current?.play();

            return;
        }
        videoRef.current?.pause();
        setPlaying(false);
    };

    const handleUpdateBuffer = () => {
        const videoEL = videoRef.current;

        if (!videoEL?.buffered.length) {
            setBuffer(0);

            return;
        }

        const bufferedEnd = videoEL.buffered.end(videoEL.buffered.length - 1);

        setBuffer(bufferedEnd);
    };

    useEffect(() => {
        const videoEl = videoRef.current;

        if (!videoEl) return undefined;
        console.log(videoEl.duration);

        if (HLS.isSupported()) {
            const hls: HLS = new HLS({
                enableWorker: true,
                lowLatencyMode: true,
                backBufferLength: 30,
            });

            hls.loadSource(src);
            hls.attachMedia(videoEl);

            hlsRef.current = hls;
        } else if (HLS_MIME_TYPES.some((type) => videoEl.canPlayType(type))) {
            videoEl.src = src;
        }

        return () => {
            if (hlsRef.current) hlsRef.current.destroy();
        };
    }, [src]);

    return (
        <div className={styles.player}>
            {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
            <video
                ref={videoRef}
                onWaiting={handleWaiting}
                onCanPlay={handleCanplay}
                autoPlay={autoplay}
                className={styles.video}
                onProgress={handleUpdateBuffer}
                onDurationChange={(event) => {
                    setDuration(event.currentTarget.duration);
                }}
            />
            <Controls
                isPlaying={playing}
                setPlaying={handleSetPlaying}
                className={styles.controls}
                buffer={buffer}
                duration={duration}
            />
        </div>
    );
};
