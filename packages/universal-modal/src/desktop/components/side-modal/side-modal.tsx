import React, { forwardRef, type MutableRefObject, useRef } from 'react';
import cn from 'classnames';

import { BaseModal } from '@alfalab/core-components-base-modal';
import { normalizeTestId } from '@alfalab/core-components-shared';

import { useScrollableContainerRef } from '../../hooks/use-scrollable-container-ref';
import { type UniversalModalDesktopProps } from '../../types/props';
import { getFullSizeModalTransitions } from '../../utils/get-full-size-modal-transitions';
import { getHeightCapStyles } from '../../utils/get-height-cap-styles';
import { getHeightValue } from '../../utils/get-height-value';
import { getMarginStyles } from '../../utils/get-margin-styles';
import { getWidthCapStyles } from '../../utils/get-width-cap-styles';
import { ModalContent } from '../modal-content/modal-content';

import { getDefaultTransitionProps } from './get-default-transition-props';

import styles from './index.module.css';

export const SideModal = forwardRef<HTMLDivElement, UniversalModalDesktopProps>((props, ref) => {
    const {
        width = 500,
        height = 'fullHeight',
        horizontalAlign = 'center',
        verticalAlign = 'center',
        overlay = true,
        open,
        dataTestId,
        className,
        children,
        margin,
        scrollableContainerRef: scrollableContainerRefProp,
        onClose,
        wrapperClassName,
        ...restProps
    } = normalizeTestId(props);
    const componentRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const { handleWheel, scrollableContainerRef } = useScrollableContainerRef({
        overlay,
        refObject: scrollableContainerRefProp,
    });

    const {
        isFullSizeModal,
        componentTransitions: fullSizeModalContentTransitions,
        backdropTransitions: fullSizeModalBackdropTransitions,
    } = getFullSizeModalTransitions({ verticalAlign, width, height });

    const withoutOverlay = !overlay;

    return (
        <BaseModal
            {...restProps}
            open={open}
            dataTestId={dataTestId}
            ref={ref}
            componentRef={componentRef}
            contentElementRef={contentRef}
            scrollHandler={scrollableContainerRef as MutableRefObject<HTMLDivElement | null>}
            scrollContainerFillsViewport={false}
            disableBlockingScroll={withoutOverlay}
            wrapperClassName={cn(styles.wrapper, styles.baseModalContainer, wrapperClassName, {
                [styles.wrapperAlignStart]: horizontalAlign === 'start',
                [styles.wrapperAlignEnd]: horizontalAlign === 'end',
                [styles.wrapperJustifyCenter]: verticalAlign === 'center',
                [styles.wrapperJustifyEnd]: verticalAlign === 'bottom',
                [styles.withoutOverlay]: withoutOverlay,
            })}
            className={cn(
                styles.component,
                className,
                styles.baseModalComponent,
                getMarginStyles({ styles, margin }),
                getHeightCapStyles({ styles, margin }),
                getWidthCapStyles({ styles, margin }),
            )}
            contentClassName={styles.content}
            transitionProps={{
                ...getDefaultTransitionProps({
                    horizontalAlign,
                    margin,
                }),
                ...(isFullSizeModal && fullSizeModalContentTransitions),
                ...restProps.transitionProps,
            }}
            backdropProps={{
                shouldRender: overlay,
                ...(isFullSizeModal && fullSizeModalBackdropTransitions),
                ...restProps.backdropProps,
            }}
            componentDivProps={{
                style: {
                    width: width === 'fullWidth' ? '100%' : width,
                    height: getHeightValue(height),
                },
            }}
            onWheel={handleWheel}
            onClose={onClose}
        >
            <ModalContent height={height} scrollableContainerRef={scrollableContainerRef}>
                {children}
            </ModalContent>
        </BaseModal>
    );
});
