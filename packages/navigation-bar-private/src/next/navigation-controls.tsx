import React from 'react';
import cn from 'classnames';

import { getDataTestId } from '@alfalab/core-components-shared';
import { ChevronLeftLine24Icon } from '@alfalab/icons-glyph-26/ChevronLeftLine24Icon';

import { BackArrowAddon } from './back-arrow-addon';
import { Closer } from './closer';
import { type NavigationRowBaseProps } from './types';

import styles from './index.module.css';

type NavigationBackButtonProps = Pick<
    NavigationRowBaseProps,
    'backButtonClassName' | 'backButtonProps' | 'colors' | 'dataTestId' | 'onBack'
> & {
    textOpacity: number;
};

export const NavigationBackButton = ({
    backButtonClassName,
    backButtonProps,
    colors,
    dataTestId,
    onBack,
    textOpacity,
}: NavigationBackButtonProps) => (
    <div className={cn(styles.addon, backButtonClassName)}>
        <BackArrowAddon
            data-test-id={getDataTestId(dataTestId, 'back-button')}
            text={null}
            {...backButtonProps}
            className={cn(styles.backButtonClassName, backButtonProps?.className)}
            colors={colors}
            textOpacity={textOpacity}
            onClick={onBack}
            icon={ChevronLeftLine24Icon}
            size={40}
            iconWrapperClassName={styles.backButtonIconClassName}
        />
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
