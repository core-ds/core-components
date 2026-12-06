import React, { type ComponentProps, type FC } from 'react';

import styles from './index.module.css';

export interface HapticFallbackProps {
    disabled?: boolean;
    onLabelClick?: ComponentProps<'label'>['onClick'];
    onInputClick?: ComponentProps<'input'>['onClick'];
}

export const HapticFallback: FC<HapticFallbackProps> = ({ onLabelClick, onInputClick }) => (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <label tabIndex={-1} className={styles.component} onClick={onLabelClick}>
        <input
            {...{ switch: '' }}
            tabIndex={-1}
            className={styles.input}
            type='checkbox'
            onClick={onInputClick}
        />
    </label>
);
