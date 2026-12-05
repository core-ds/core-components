import React, { forwardRef, useEffect, useRef } from 'react';

import { type PlainHeaderLayout } from './header-layout';
import { NavigationBarLayout } from './navigation-bar-layout';
import { getPlainScrollGeometry } from './plain-scroll-geometry';
import { getTitleSlots } from './title-slots';
import { ADDONS_HEIGHT, getHeaderClipPath, getScrollProgress } from './title-transition';
import { type NavigationBarLayoutProps } from './types';
import { useContentCollapseMeasurements } from './use-content-collapse-measurements';
import { useHeaderScroll } from './use-header-scroll';

type NavigationBarWithoutImageProps = NavigationBarLayoutProps & {
    layout: PlainHeaderLayout;
};

export const NavigationBarWithoutImage = forwardRef<HTMLDivElement, NavigationBarWithoutImageProps>(
    ({ layout, scrollableParentRef, ...viewProps }, ref) => {
        const { navigation, title } = layout;
        const headerRef = useRef<HTMLDivElement>(null);
        const mainLineRef = useRef<HTMLDivElement>(null);
        const mainLinePaddingTopRef = useRef('0px');
        const slides = navigation === 'sticky-row';
        const measurements = useContentCollapseMeasurements({ headerRef, mainLineRef, title });
        const { clipDistance, clipExitDistance } = measurements;
        const { collapseDistance, titleFadeDistance, scrollLimit } = getPlainScrollGeometry(
            navigation,
            measurements,
        );

        useEffect(() => {
            if (slides && headerRef.current) {
                mainLinePaddingTopRef.current = getComputedStyle(headerRef.current).paddingTop;
            }
        }, [scrollableParentRef, slides, clipExitDistance, clipDistance, titleFadeDistance]);

        const scrollTop = useHeaderScroll(scrollableParentRef, scrollLimit);
        const headerPaddingTop = mainLinePaddingTopRef.current;
        const titleSlots = getTitleSlots({
            title,
            measurements,
            scrollTop,
            titleFadeDistance,
            compactTop: headerPaddingTop,
        });
        const backButtonFadeDistance =
            title.position === 'none' ? ADDONS_HEIGHT / 2 : ADDONS_HEIGHT;
        const backButtonTextOpacity = slides
            ? 1 - getScrollProgress(scrollTop, backButtonFadeDistance)
            : 1;

        return (
            <NavigationBarLayout
                {...viewProps}
                ref={ref}
                headerRef={headerRef}
                mainLineRef={mainLineRef}
                layout={layout}
                titleSlots={titleSlots}
                backButtonTextOpacity={backButtonTextOpacity}
                headerStyle={{
                    clipPath:
                        navigation === 'clip'
                            ? getHeaderClipPath(scrollTop, clipDistance)
                            : undefined,
                    ...(slides && { top: -collapseDistance }),
                }}
                rowStyle={
                    slides
                        ? {
                              marginTop: `-${headerPaddingTop}`,
                              paddingTop: headerPaddingTop,
                          }
                        : undefined
                }
            />
        );
    },
);

NavigationBarWithoutImage.displayName = 'NavigationBarWithoutImage';
