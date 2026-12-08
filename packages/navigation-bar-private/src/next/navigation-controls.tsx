import React from 'react';
import cn from 'classnames';

import { getDataTestId } from '@alfalab/core-components-shared';
import { ChevronLeftLine24Icon } from '@alfalab/icons-glyph-26/ChevronLeftLine24Icon';
import { CrossLine24Icon } from '@alfalab/icons-glyph-26/CrossLine24Icon';

import { BackButton } from './back-button';
import { CloseButton } from './close-button';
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

type NavigationCloseButtonProps = Pick<NavigationRowBaseProps, 'dataTestId' | 'onClose'>;

export const NavigationCloseButton = ({ dataTestId, onClose }: NavigationCloseButtonProps) => (
    <div className={cn(styles.addon, styles.closer)}>
        <CloseButton dataTestId={getDataTestId(dataTestId, 'closer')} onClick={onClose}>
            <CrossLine24Icon />
        </CloseButton>
    </div>
);
