import React, { type ReactNode } from 'react';

import { IconButton } from '@alfalab/core-components-icon-button';
import { Text } from '@alfalab/core-components-typography';
import { ChevronLeftMIcon } from '@alfalab/icons-glyph/ChevronLeftMIcon';
import { ChevronRightMIcon } from '@alfalab/icons-glyph/ChevronRightMIcon';

import styles from './index.module.css';

export interface SettingRowProps {
    label: string;
    value: string;
    leftAddon?: ReactNode;
    onPrevious?: () => void;
    onNext?: () => void;
}

const arrowButtonProps = {
    size: 24,
    view: 'primary',
    colors: 'inverted',
    transparentBg: true,
    type: 'button',
} as const;

export const SettingRow = ({ label, value, leftAddon, onPrevious, onNext }: SettingRowProps) => (
    <div className={styles.content}>
        {leftAddon && (
            <span className={styles.addon} aria-hidden={true}>
                {leftAddon}
            </span>
        )}

        <Text className={styles.label} view='component-primary' color='primary-inverted'>
            {label}
        </Text>

        <div className={styles.switch}>
            <IconButton
                {...arrowButtonProps}
                icon={<ChevronLeftMIcon aria-hidden={true} />}
                aria-label={`${label}: предыдущее значение`}
                disabled={!onPrevious}
                onClick={onPrevious}
            />

            <Text
                className={styles.value}
                view='component-primary'
                color='primary-inverted'
                aria-live='polite'
            >
                {value}
            </Text>

            <IconButton
                {...arrowButtonProps}
                icon={<ChevronRightMIcon aria-hidden={true} />}
                aria-label={`${label}: следующее значение`}
                disabled={!onNext}
                onClick={onNext}
            />
        </div>
    </div>
);
