import React, { type CSSProperties, forwardRef, type ReactNode, type RefObject } from 'react';
import mergeRefs from 'react-merge-refs';
import cn from 'classnames';

import { getDataTestId } from '@alfalab/core-components-shared';

import { type HeaderLayout } from './header-layout';
import { NavigationContent } from './navigation-content';
import { NavigationRow } from './navigation-row';
import { type NavigationBarLayoutProps, type TitleSlots } from './types';

import styles from './index.module.css';

type NavigationBarViewProps = Omit<NavigationBarLayoutProps, 'scrollableParentRef'> & {
    headerRef: RefObject<HTMLDivElement>;
    mainLineRef: RefObject<HTMLDivElement>;
    layout: Pick<HeaderLayout, 'navigation' | 'title'>;
    titleSlots: TitleSlots;
    backButtonTextOpacity?: number;
    headerClassName?: string;
    headerStyle?: CSSProperties;
    rowClassName?: string;
    rowStyle?: CSSProperties;
    bottomAddonsStyle?: CSSProperties;
    stickyNavigationRef?: RefObject<HTMLDivElement>;
    scrollingImage?: ReactNode;
    background?: ReactNode;
    imageUnder?: ReactNode;
};

export const NavigationBarLayout = forwardRef<HTMLDivElement, NavigationBarViewProps>(
    (
        {
            backButtonTextOpacity = 1,
            background,
            bottomAddons,
            bottomAddonsClassName,
            bottomAddonsStyle,
            className,
            contentProps,
            dataName,
            headerClassName,
            headerRef,
            headerStyle,
            imageUnder,
            layout: { navigation: navigationMode, title },
            mainLineRef,
            rowClassName,
            rowProps,
            rowStyle,
            scrollingImage,
            stickyNavigationRef,
            titleSlots: { mainContent, compactContent, bottomContent },
        },
        ref,
    ) => {
        const clips = navigationMode === 'clip';
        const stickyGroup = navigationMode === 'sticky-group';
        const bottomAddonsElement = bottomAddons && (
            <div
                className={cn(styles.bottomAddons, bottomAddonsClassName)}
                style={stickyGroup ? undefined : bottomAddonsStyle}
            >
                {bottomAddons}
            </div>
        );
        const navigation = (
            <NavigationRow
                {...rowProps}
                backButtonTextOpacity={backButtonTextOpacity}
                className={cn(
                    {
                        [styles.mainLineClipCollapse]: clips,
                        [styles.mainLineSticky]: navigationMode === 'sticky-row',
                    },
                    rowClassName,
                )}
                compactContent={compactContent}
                contentProps={contentProps}
                mainContent={mainContent}
                mainLineRef={mainLineRef}
                style={rowStyle}
            />
        );

        return (
            <React.Fragment>
                {scrollingImage}
                <div
                    ref={mergeRefs([ref, headerRef])}
                    className={cn(
                        styles.header,
                        className,
                        { [styles.withClipCollapse]: clips },
                        headerClassName,
                    )}
                    data-test-id={getDataTestId(rowProps.dataTestId)}
                    style={headerStyle}
                    data-name={dataName}
                >
                    {background}
                    {stickyGroup ? (
                        <div ref={stickyNavigationRef} className={styles.stickyNavigation}>
                            {navigation}
                            {bottomAddonsElement}
                        </div>
                    ) : (
                        navigation
                    )}
                    {imageUnder}
                    {bottomContent && (
                        <NavigationContent
                            key={title.mode === 'fade' ? 'fade' : 'below'}
                            {...contentProps}
                            {...bottomContent}
                            align={title.mode === 'static' ? 'center' : 'left'}
                        />
                    )}
                    {!stickyGroup && bottomAddonsElement}
                </div>
            </React.Fragment>
        );
    },
);

NavigationBarLayout.displayName = 'NavigationBarLayout';
