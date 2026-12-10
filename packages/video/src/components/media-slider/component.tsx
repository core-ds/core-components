import React from 'react';
import cn from 'classnames';

import styles from './index.module.css';

interface MediaSliderProps {
    min?: number;
    max: number;
    value: number;
    step?: number;
    disabled?: boolean;
    className?: string;
    'aria-label': string;
    onChange?: (value: number) => void;
}

export const MediaSlider: React.FC<MediaSliderProps> = ({
    min = 0,
    max,
    value,
    step = 0.01,
    disabled,
    className,
    'aria-label': ariaLabel,
    onChange,
}) => {
    const range = max - min;
    const isValidRange = Number.isFinite(range) && range > 0;
    const valuePercent = isValidRange
        ? Math.max(0, Math.min(100, ((value - min) / range) * 100))
        : 0;

    return (
        <div className={cn(styles.wrapper, className)}>
            <div className={styles.progress} style={{ width: `${valuePercent}%` }} />
            <input
                type='range'
                step={step}
                min={min}
                max={isValidRange ? max : min}
                value={value}
                disabled={disabled || !isValidRange}
                aria-label={ariaLabel}
                className={styles.slider}
                onChange={(event) => {
                    onChange?.(event.currentTarget.valueAsNumber);
                }}
            />
        </div>
    );
};
