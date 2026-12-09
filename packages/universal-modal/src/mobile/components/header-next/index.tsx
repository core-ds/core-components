import React, { type FC, useContext, useEffect } from 'react';
import cn from 'classnames';

import {
    NavigationBarPrivateNext,
    type NavigationBarPrivateNextProps,
} from '@alfalab/core-components-navigation-bar-private/next';
import { getDataTestId } from '@alfalab/core-components-shared';

import { ModalContext } from '../../../Context';

import styles from './base-header-next/index.module.css';

export type HeaderMobileNextProps = Pick<
    NavigationBarPrivateNextProps,
    | 'bottomAddons'
    | 'bottomAddonsClassName'
    | 'children'
    | 'className'
    | 'contentClassName'
    | 'dataTestId'
    | 'hasBackButton'
    | 'hasCloser'
    | 'headerMode'
    | 'image'
    | 'leftAddons'
    | 'onBack'
    | 'rightAddons'
    | 'subtitle'
    | 'title'
    | 'trim'
>;

export const HeaderMobileNext: FC<HeaderMobileNextProps> = (props) => {
    const { className, dataTestId, ...restProps } = props;

    const { componentRef, onClose, setHasHeader } = useContext(ModalContext);
    const hasContent = Boolean(restProps.title || restProps.children || restProps.bottomAddons);

    useEffect(() => {
        setHasHeader(true);

        return () => {
            setHasHeader(false);
        };
    }, [setHasHeader]);

    return (
        <NavigationBarPrivateNext
            {...restProps}
            dataTestId={getDataTestId(dataTestId, 'header')}
            className={cn(styles.header, styles.sticky, className, {
                [styles.hasContent]: hasContent,
            })}
            headerBackgroundClassName={styles.headerBackground}
            scrollableParentRef={componentRef}
            onClose={onClose}
        />
    );
};
