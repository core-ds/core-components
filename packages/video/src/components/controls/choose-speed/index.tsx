import React from 'react';

import { Text } from '@alfalab/core-components-typography';
import { AVAILABLE_SPEEDS } from '@alfalab/core-components-video/constants';
import { type Speeds } from '@alfalab/core-components-video/types';
import { useId } from '@alfalab/hooks';
import { CheckmarkCompactMIcon } from '@alfalab/icons-glyph/CheckmarkCompactMIcon';

import styles from './index.module.css';

export interface ChooseSpeedProps {
    playbackRate: Speeds;
    onSetPlaybackRate: (rate: Speeds) => void;
}

export const ChooseSpeed = (props: ChooseSpeedProps) => {
    const { playbackRate, onSetPlaybackRate } = props;
    const groupName = useId();

    return (
        <fieldset className={styles.speed} aria-label='Скорость воспроизведения'>
            {AVAILABLE_SPEEDS.map((rate) => (
                <label key={rate} className={styles.speedElement}>
                    <input
                        className={styles.input}
                        type='radio'
                        name={groupName}
                        value={rate}
                        checked={rate === playbackRate}
                        onChange={() => onSetPlaybackRate(rate)}
                    />
                    <span className={styles.content}>
                        <Text view='component-primary' color='primary-inverted'>
                            {rate === 1 ? 'Обычная' : `${rate}x`}
                        </Text>

                        {rate === playbackRate && (
                            <CheckmarkCompactMIcon color='white' aria-hidden={true} />
                        )}
                    </span>
                </label>
            ))}
        </fieldset>
    );
};
