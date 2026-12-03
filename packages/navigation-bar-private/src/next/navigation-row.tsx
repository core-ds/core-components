import React, { type CSSProperties, type RefObject } from 'react';
import cn from 'classnames';

import { NavigationContent } from './navigation-content';
import { NavigationBackButton, NavigationCloser } from './navigation-controls';
import {
    type NavigationContentAppearance,
    type NavigationContentBaseProps,
    type NavigationRowBaseProps,
} from './types';
import { useNavigationRowLayout } from './use-navigation-row-layout';

import styles from './index.module.css';

type RowContentAppearance = Omit<NavigationContentAppearance, 'extraClassName'>;

type NavigationRowProps = NavigationRowBaseProps & {
    backButtonTextOpacity: number;
    className?: string;
    compactContent?: RowContentAppearance;
    contentProps: NavigationContentBaseProps;
    mainContent?: RowContentAppearance;
    mainLineRef: RefObject<HTMLDivElement>;
    style?: CSSProperties;
};

export const NavigationRow = ({
    addonClassName,
    backButtonClassName,
    backButtonProps,
    backButtonTextOpacity,
    className,
    closerClassName,
    closerIcon,
    closerProps,
    colors,
    compactContent,
    contentProps,
    dataTestId,
    hasBackButton,
    hasCloser,
    headerMode,
    leftAddons,
    mainContent,
    mainLineRef,
    onBack,
    onClose,
    rightAddons,
    style,
}: NavigationRowProps) => {
    const titleAlign = headerMode === 'left' ? 'left' : 'center';
    const { leftAddonsRef, rightAddonsRef, contentMargin, mainLineMargin, centeredInset } =
        useNavigationRowLayout({
            headerMode,
            hasMainContent: Boolean(mainContent),
            hasBackButton,
            hasCloser,
            leftAddons,
            rightAddons,
        });

    return (
        <div
            ref={mainLineRef}
            className={cn(styles.mainLine, className)}
            style={{
                ...style,
                marginLeft: mainLineMargin?.left,
                marginRight: mainLineMargin?.right,
            }}
        >
            {Boolean(leftAddons || hasBackButton) && (
                <div className={styles.addonsWrapper} ref={leftAddonsRef}>
                    {hasBackButton && (
                        <NavigationBackButton
                            backButtonClassName={backButtonClassName}
                            backButtonProps={backButtonProps}
                            colors={colors}
                            dataTestId={dataTestId}
                            onBack={onBack}
                            textOpacity={backButtonTextOpacity}
                        />
                    )}
                    {leftAddons && (
                        <div className={cn(styles.addon, addonClassName)}>{leftAddons}</div>
                    )}
                </div>
            )}

            {mainContent && (
                <NavigationContent
                    {...contentProps}
                    {...mainContent}
                    align={titleAlign}
                    extraClassName={
                        titleAlign === 'center' ? styles.showStaticContentOnTop : undefined
                    }
                    style={{
                        ...mainContent.style,
                        marginLeft: contentMargin.left,
                        marginRight: contentMargin.right,
                    }}
                />
            )}
            {compactContent && (
                <NavigationContent
                    {...contentProps}
                    {...compactContent}
                    align='center'
                    extraClassName={cn(styles.withBothAddons, styles.centeredContent)}
                    style={{
                        ...compactContent.style,
                        left: centeredInset,
                        right: centeredInset,
                    }}
                />
            )}

            {Boolean(rightAddons || hasCloser) && (
                <div className={cn(styles.addonsWrapper, styles.rightAddons)} ref={rightAddonsRef}>
                    {rightAddons && (
                        <div className={cn(styles.addon, addonClassName)}>{rightAddons}</div>
                    )}
                    {hasCloser && (
                        <NavigationCloser
                            closerClassName={closerClassName}
                            closerIcon={closerIcon}
                            closerProps={closerProps}
                            colors={colors}
                            dataTestId={dataTestId}
                            onClose={onClose}
                        />
                    )}
                </div>
            )}
        </div>
    );
};
