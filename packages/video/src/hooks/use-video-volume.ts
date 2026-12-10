import { type RefObject, type SyntheticEvent, useEffect, useRef, useState } from 'react';

import { type VideoProps } from '@alfalab/core-components-video/component';

export const useVideoVolume = ({
    videoRef,
    defaultMuted,
}: {
    videoRef: RefObject<HTMLVideoElement>;
    defaultMuted?: VideoProps['defaultMuted'];
}) => {
    const [volume, setVolume] = useState(1);
    const [isMuted, setIsMuted] = useState(defaultMuted ?? false);
    const initialMutedRef = useRef(defaultMuted);

    const handleVideoVolumeChange = (event: SyntheticEvent<HTMLVideoElement>) => {
        const { volume: newVolume, muted: newMuted } = event.currentTarget;

        setVolume(newVolume);
        setIsMuted(newMuted);

        try {
            localStorage.setItem('volumeLevel', String(newVolume));
            localStorage.setItem('muted', String(newMuted));
        } catch {
            // Управление звуком работает и без сохранения настроек.
        }
    };

    const handleMuteChange = (value: boolean) => {
        setIsMuted(value);

        try {
            localStorage.setItem('muted', String(value));
        } catch {
            // Управление звуком работает и без сохранения настроек.
        }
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
        let restoredVolume = 1;

        try {
            const storedVolume = Number(localStorage.getItem('volumeLevel') ?? 1);
            const storedMuted = localStorage.getItem('muted') === 'true';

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
