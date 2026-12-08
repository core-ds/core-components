import React from 'react';
import cn from 'classnames';

import { getDataTestId } from '@alfalab/core-components-shared';
import { ChevronLeftLine24Icon } from '@alfalab/icons-glyph-26/ChevronLeftLine24Icon';

import { BackButton } from './back-button';
import { Closer } from './closer';
import { type NavigationRowBaseProps } from './types';

import styles from './index.module.css';

type NavigationBackButtonProps = Pick<NavigationRowBaseProps, 'dataTestId' | 'onBack'>;

export const NavigationBackButton = ({ dataTestId, onBack }: NavigationBackButtonProps) => (
    <div className={styles.addon}>
        <BackButton dataTestId={getDataTestId(dataTestId, 'back-button')} onClick={onBack}>
            <ChevronLeftLine24Icon />
        </BackButton>
    </div>
);

type NavigationCloserProps = Pick<
    NavigationRowBaseProps,
    'closerClassName' | 'closerIcon' | 'closerProps' | 'colors' | 'dataTestId' | 'onClose'
>;

export const NavigationCloser = ({
    closerClassName,
    closerIcon,
    closerProps = {},
    colors,
    dataTestId,
    onClose,
}: NavigationCloserProps) => (
    <div className={cn(styles.addon, styles.closer, closerClassName)}>
        <Closer
            icon={closerIcon}
            colors={colors}
            dataTestId={getDataTestId(dataTestId, 'closer')}
            onClose={onClose}
            {...closerProps}
            className={cn(styles.closeButtonWrapperClassName, closerProps.className)}
            size={40}
            buttonClassName={styles.closeButtonClassName}
        />
    </div>
);
