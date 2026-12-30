import { type SyntheticEvent, useEffect, useRef, useState } from 'react';

import { type VideoProps, type VideoRefProps } from '@alfalab/core-components-video/types';

const DEFAULT_VOLUME = 1;
const UNMUTE_FALLBACK_VOLUME = 0.5;

const VOLUME_STORAGE_KEY = 'volumeLevel';
const MUTED_STORAGE_KEY = 'muted';

type UseVideoVolumeProps = VideoRefProps & Pick<VideoProps, 'defaultMuted'>;

export const useVideoVolume = ({ videoRef, defaultMuted }: UseVideoVolumeProps) => {
    const [volume, setVolume] = useState(DEFAULT_VOLUME);
    const [isMuted, setIsMuted] = useState(defaultMuted ?? false);
    const initialMutedRef = useRef(defaultMuted);

    const handleVideoVolumeChange = (event: SyntheticEvent<HTMLVideoElement>) => {
        const { volume: newVolume, muted: newMuted } = event.currentTarget;

        setVolume(newVolume);
        setIsMuted(newMuted);

        try {
            localStorage.setItem(VOLUME_STORAGE_KEY, String(newVolume));
            localStorage.setItem(MUTED_STORAGE_KEY, String(newMuted));
        } catch {
            // Управление звуком работает и без сохранения настроек.
        }
    };

    const handleMuteChange = (value: boolean) => {
        const video = videoRef.current;

        if (!video) return;

        if (!value && video.volume === 0) {
            video.volume = UNMUTE_FALLBACK_VOLUME;
        }

        video.muted = value;
    };

    const handleVolumeControlChange = (value: number) => {
        const video = videoRef.current;

        if (!video) return;

        video.volume = value;
        video.muted = value === 0;
    };

    useEffect(() => {
        const video = videoRef.current;

        if (!video) return;

        let restoredMuted = initialMutedRef.current ?? false;
        let restoredVolume = DEFAULT_VOLUME;

        try {
            const storedVolume = Number(localStorage.getItem(VOLUME_STORAGE_KEY) ?? 1);
            const storedMuted = localStorage.getItem(MUTED_STORAGE_KEY) === 'true';

            restoredVolume = storedVolume >= 0 && storedVolume <= 1 ? storedVolume : 1;

            restoredMuted = initialMutedRef.current ?? storedMuted;
        } catch {
            // Управление звуком работает и без сохранения настроек.
        }

        video.volume = restoredVolume;
        video.muted = restoredMuted;

        setVolume(restoredVolume);
        setIsMuted(restoredMuted);
    }, [videoRef]);

    return {
        volume,
        isMuted,
        handleMuteChange,
        handleVideoVolumeChange,
        handleVolumeControlChange,
    };
};
