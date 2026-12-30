import React, { useRef } from 'react';
import cn from 'classnames';

import { useFocus } from '@alfalab/hooks';

import styles from './index.module.css';

interface MediaSliderProps
    extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'type'> {
    min?: number;
    max: number;
    value: number;
    step?: number;
    focusedClassName?: string;
    'aria-label': string;
    onChange?: (value: number) => void;
}

export const MediaSlider: React.FC<MediaSliderProps> = ({
    min = 0,
    max,
    value,
    step = 0.1,
    disabled,
    className,
    focusedClassName,
    onChange,
    ...restProps
}) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const [focused] = useFocus(inputRef, 'keyboard');
    const range = max - min;
    const isValidRange = Number.isFinite(range) && range > 0;
    const valuePercent = isValidRange
        ? Math.max(0, Math.min(100, ((value - min) / range) * 100))
        : 0;

    return (
        <div className={cn(styles.wrapper, className, focused && focusedClassName)}>
            <div className={styles.progress} style={{ width: `${valuePercent}%` }} />
            <input
                {...restProps}
                ref={inputRef}
                type='range'
                step={step}
                min={min}
                max={isValidRange ? max : min}
                value={value}
                disabled={disabled || !isValidRange}
                className={cn(styles.slider, { [styles.focused]: focused })}
                onChange={(event) => {
                    onChange?.(event.currentTarget.valueAsNumber);
                }}
            />
        </div>
    );
};
