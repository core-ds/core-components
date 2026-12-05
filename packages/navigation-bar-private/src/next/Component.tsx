import React, { forwardRef } from 'react';

import { getHeaderLayout } from './header-layout';
import { NavigationBarWithImage } from './navigation-bar-with-image';
import { NavigationBarWithoutImage } from './navigation-bar-without-image';
import { type NavigationBarLayoutProps, type NavigationBarPrivateNextProps } from './types';

/*
 * TODO выделить общее ядро с NavigationBarPrivate
 * TODO максимально закрыть типизацию
 */
export const NavigationBarPrivateNext = forwardRef<HTMLDivElement, NavigationBarPrivateNextProps>(
    (
        {
            bottomAddons,
            bottomAddonsClassName,
            children,
            className,
            colors = 'default',
            contentClassName,
            dataName,
            dataTestId,
            headerBackgroundClassName,
            headerMode = 'relative',
            image,
            scrollableParentRef,
            subtitle,
            subtitleClassName,
            title,
            titleClassName,
            titleRef,
            trim = true,
            ...rowProps
        },
        ref,
    ) => {
        const layout = getHeaderLayout({
            headerMode,
            image,
            hasLeftPart: Boolean(rowProps.leftAddons || rowProps.hasBackButton),
            hasBottomAddons: Boolean(bottomAddons),
            title,
            subtitle,
            children,
        });
        const layoutProps: NavigationBarLayoutProps = {
            bottomAddons,
            bottomAddonsClassName,
            className,
            contentProps: {
                children,
                contentClassName,
                dataTestId,
                subtitle,
                subtitleClassName,
                title,
                titleClassName,
                titleRef,
                trim,
            },
            dataName,
            rowProps: {
                ...rowProps,
                colors,
                dataTestId,
                headerMode,
            },
            scrollableParentRef,
        };

        return layout.kind === 'image' ? (
            <NavigationBarWithImage
                {...layoutProps}
                headerBackgroundClassName={headerBackgroundClassName}
                layout={layout}
                ref={ref}
            />
        ) : (
            <NavigationBarWithoutImage {...layoutProps} layout={layout} ref={ref} />
        );
    },
);

NavigationBarPrivateNext.displayName = 'NavigationBarPrivateNext';
