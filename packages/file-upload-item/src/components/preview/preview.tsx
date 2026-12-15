import React, { type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';

import styles from './index.module.css';

export interface PreviewProps {
    children: ReactNode;
    onClick: (event: MouseEvent<HTMLDivElement>) => void;
}

export const Preview = ({ children, onClick }: PreviewProps) => {
    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.target !== event.currentTarget) return;

        if (event.key === 'Enter' && !event.repeat) {
            event.currentTarget.click();
        }
    };

    return (
        <div
            className={styles.preview}
            role='button'
            tabIndex={0}
            onClick={onClick}
            onKeyDown={handleKeyDown}
        >
            {children}
        </div>
    );
};
