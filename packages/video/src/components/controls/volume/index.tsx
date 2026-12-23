import React from 'react';

import { IconButton } from '@alfalab/core-components-icon-button';
import { MediaSlider } from '@alfalab/core-components-video/components/media-slider/component';
import { SoundMIcon } from '@alfalab/icons-glyph/SoundMIcon';
import { SoundOffCompactMIcon } from '@alfalab/icons-glyph/SoundOffCompactMIcon';

import styles from './index.module.css';

interface VolumeProps {
    volume: number;
    muted?: boolean;
    onMuteChange?: (value: boolean) => void;
    onVolumeChange?: (value: number) => void;
}

export const Volume = ({ volume, muted, onMuteChange, onVolumeChange }: VolumeProps) => (
    <div className={styles.volume}>
        <IconButton
            size={40}
            aria-label={muted ? 'Включить звук' : 'Выключить звук'}
            onClick={() => onMuteChange?.(!muted)}
            icon={muted ? SoundOffCompactMIcon : SoundMIcon}
        />
        <MediaSlider aria-label='Громкость' max={1} value={volume} onChange={onVolumeChange} />
    </div>
);
