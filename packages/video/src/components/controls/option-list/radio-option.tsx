import React from 'react';

import { Text } from '@alfalab/core-components-typography';
import { CheckmarkCompactMIcon } from '@alfalab/icons-glyph/CheckmarkCompactMIcon';

import styles from './index.module.css';

export interface RadioOptionProps {
    name: string;
    label: string;
    checked: boolean;
    disabled?: boolean;
    onChange: () => void;
    value: string | number;
}

export const RadioOption = ({
    name,
    label,
    checked,
    disabled,
    onChange,
    value,
}: RadioOptionProps) => (
    <label className={styles.option}>
        <input
            className={styles.input}
            type='radio'
            name={name}
            checked={checked}
            disabled={disabled}
            onChange={onChange}
            value={value}
        />
        <span className={styles.content}>
            <Text className={styles.label} view='component-primary' color='primary-inverted'>
                {label}
            </Text>
            {checked && <CheckmarkCompactMIcon aria-hidden={true} />}
        </span>
    </label>
);
