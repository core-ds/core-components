import React, { type ReactNode } from 'react';

import styles from './index.module.css';

export interface OptionListProps {
    children: ReactNode;
    'aria-label': string;
}

export const OptionList = ({ children, 'aria-label': ariaLabel }: OptionListProps) => (
    <fieldset className={styles.list} aria-label={ariaLabel}>
        {children}
    </fieldset>
);
