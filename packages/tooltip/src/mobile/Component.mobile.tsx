import React, { Fragment, useState } from 'react';
import cn from 'classnames';

import { BottomSheet } from '@alfalab/core-components-bottom-sheet';
import { ButtonMobile } from '@alfalab/core-components-button/mobile';
import { getDataTestId, normalizeTestId } from '@alfalab/core-components-shared';

import { type TooltipMobileProps } from '../types';

import styles from './mobile.module.css';

export const TooltipMobile: React.FC<TooltipMobileProps> = (props) => {
    const {
        onClose,
        actionButtonTitle = 'Понятно',
        content,
        targetRef,
        onOpen,
        onTargetClick,
        targetClassName,
        children,
        getPortalContainer,
        targetTag: TargetTag = 'div',
        open: openProp,
        dataTestId,
        colors = 'default',
        ...restProps
    } = normalizeTestId(props);
    const [visible, setVisible] = useState(!!openProp);
    const show = openProp === undefined ? visible : openProp;

    const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
        event.stopPropagation();

        onTargetClick?.(event);

        if (!show) {
            if (openProp === undefined) setVisible(true);
            onOpen?.();
        }
    };

    const handleClose = (event?: React.MouseEvent<HTMLElement>) => {
        event?.stopPropagation();

        if (show) {
            if (openProp === undefined) setVisible(false);
            onClose?.();
        }
    };

    return (
        <Fragment>
            <BottomSheet
                open={show}
                colors={colors}
                actionButton={
                    <ButtonMobile
                        view='secondary'
                        colors={colors}
                        block={true}
                        size={56}
                        onClick={handleClose}
                    >
                        {actionButtonTitle}
                    </ButtonMobile>
                }
                {...restProps}
                container={getPortalContainer}
                onClose={handleClose}
                showSwipeMarker={false}
                dataTestId={getDataTestId(dataTestId, 'bottom-sheet')}
            >
                {content}
            </BottomSheet>

            {/** TODO: проверить тултип на доступность */}
            <TargetTag
                ref={targetRef as React.Ref<HTMLDivElement>}
                onClick={handleOpen}
                className={cn(styles.target, targetClassName, {
                    [styles.inline]: TargetTag === 'span',
                })}
                data-test-id={getDataTestId(dataTestId, 'target')}
            >
                {children?.props.disabled && <div className={styles.overlap} />}
                {children}
            </TargetTag>
        </Fragment>
    );
};
