import React, { type ReactNode } from 'react';

import { NoStyleButton } from '@alfalab/core-components-button/shared';

import styles from '../navigation-button.module.css';

type BackButtonProps = {
    children: ReactNode;
    dataTestId?: string;
    onClick?: () => void;
};

export const BackButton = ({ children, dataTestId, onClick }: BackButtonProps) => (
    <NoStyleButton className={styles.button} dataTestId={dataTestId} onClick={onClick}>
        {children}
    </NoStyleButton>
);
