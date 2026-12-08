import React, { type MouseEventHandler, type ReactNode } from 'react';

import { NoStyleButton } from '@alfalab/core-components-button/shared';

import styles from '../navigation-button.module.css';

type CloseButtonProps = {
    children: ReactNode;
    dataTestId?: string;
    onClick?: MouseEventHandler<HTMLButtonElement>;
};

export const CloseButton = ({ children, dataTestId, onClick }: CloseButtonProps) => (
    <NoStyleButton className={styles.closeButton} dataTestId={dataTestId} onClick={onClick}>
        {children}
    </NoStyleButton>
);
