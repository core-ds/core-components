import React, { forwardRef } from 'react';
import cn from 'classnames';

import { IconButton, type IconButtonProps } from '@alfalab/core-components-icon-button';

import styles from './index.module.css';

export interface VideoIconButtonProps
    extends Omit<IconButtonProps, 'size' | 'view' | 'colors' | 'transparentBg' | 'alignIcon'> {
    size?: 32 | 72;
}

export const VideoIconButton = forwardRef<HTMLButtonElement, VideoIconButtonProps>(
    ({ size = 32, className, ...props }, ref) => (
        <IconButton
            {...props}
            ref={ref}
            size={size === 72 ? 56 : 32}
            colors='inverted'
            className={cn(styles.button, size === 72 && styles.large, className)}
        />
    ),
);

VideoIconButton.displayName = 'VideoIconButton';
