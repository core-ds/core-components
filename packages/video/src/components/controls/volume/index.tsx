import React from 'react';

import { IconButton } from '@alfalab/core-components-icon-button';
import { MediaSlider } from '@alfalab/core-components-video/components/media-slider/component';
import { VOLUME_STEP } from '@alfalab/core-components-video/constants';
import { SoundMIcon } from '@alfalab/icons-glyph/SoundMIcon';
import { SoundOffCompactMIcon } from '@alfalab/icons-glyph/SoundOffCompactMIcon';

import styles from './index.module.css';

export interface VolumeProps {
    volume: number;
    muted?: boolean;
    onMuteChange?: (value: boolean) => void;
    onVolumeChange?: (value: number) => void;
}

/** TODO: Обработать появление ползунка громкости при изменении через клавиши */

export const Volume = ({ volume, muted, onMuteChange, onVolumeChange }: VolumeProps) => (
    <div className={styles.volume}>
        <IconButton
            className={styles.button}
            size={40}
            aria-label={muted ? 'Включить звук' : 'Выключить звук'}
            onClick={() => onMuteChange?.(!muted)}
            icon={muted ? SoundOffCompactMIcon : SoundMIcon}
        />
        {/* TODO: Сделать появление и исчезновение слайдера при наведение, по табу и по клавишам */}
        <MediaSlider
            className={styles.slider}
            focusedClassName={styles.focused}
            aria-label='Громкость'
            max={1}
            step={VOLUME_STEP}
            value={volume}
            onChange={onVolumeChange}
        />
    </div>
);
