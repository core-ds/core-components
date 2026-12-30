import { type CSSProperties, type RefObject, useCallback, useRef } from 'react';

import { type ImageHeaderLayout } from './header-layout';
import { getImageScrollGeometry } from './image-scroll-geometry';
import { getTitleSlots } from './title-slots';
import {
    getClippedTitleOffset,
    getHeaderClipPath,
    getScrollProgress,
    getTitleCollapseGeometry,
} from './title-transition';
import { useContentCollapseMeasurements } from './use-content-collapse-measurements';
import { useHeaderScroll } from './use-header-scroll';
import { useImageHeaderMeasurements } from './use-image-header-measurements';

type ImageHeaderScrollParams = {
    layout: ImageHeaderLayout;
    headerRef: RefObject<HTMLDivElement>;
    mainLineRef: RefObject<HTMLDivElement>;
    scrollableParentRef?: RefObject<HTMLDivElement>;
    hasTitle: boolean;
};

export const useImageHeaderScroll = ({
    layout,
    headerRef,
    mainLineRef,
    scrollableParentRef,
    hasTitle,
}: ImageHeaderScrollParams) => {
    const { navigation, title, imageLayer } = layout;
    const stickyNavigationRef = useRef<HTMLDivElement>(null);
    const imageUnderRef = useRef<HTMLDivElement>(null);
    const isContentUnderImage = imageLayer === 'in-flow';
    const withFadingHeaderBackground = imageLayer === 'scrolling' && hasTitle;
    const clips = navigation === 'clip';
    const scrollingClip = clips && imageLayer === 'scrolling';
    const stickyGroup = navigation === 'sticky-group';

    const imageMeasurements = useImageHeaderMeasurements({
        headerRef,
        navigationRef: stickyGroup ? stickyNavigationRef : mainLineRef,
        imageUnderRef: isContentUnderImage ? imageUnderRef : undefined,
        observeNavigation: stickyGroup || title.mode === 'fade-with-image',
    });
    const measurements = useContentCollapseMeasurements({ headerRef, mainLineRef, title });
    const {
        bottomContentHeight,
        centeredContentExtra,
        clipContentRef,
        clipDistance,
        clipExitDistance,
    } = measurements;
    const { titleFadeDistance } = getTitleCollapseGeometry(
        bottomContentHeight,
        centeredContentExtra,
    );
    const { compactHeaderHeight, imageFadeDistance, maxScrollTop, stickyDistance, titleFadeStart } =
        getImageScrollGeometry({
            ...imageMeasurements,
            centeredContentExtra,
            clipDistance,
            clipExitDistance,
            layout,
            titleFadeDistance,
            withFadingHeaderBackground,
        });

    const syncClippedTitleOffset = useCallback(
        (nextScrollTop: number) => {
            const clipContent = clipContentRef.current;

            if (clipContent) {
                const offset = getClippedTitleOffset(nextScrollTop, clipExitDistance);

                clipContent.style.transform = `translate3d(0, ${offset}px, 0)`;
            }
        },
        [clipContentRef, clipExitDistance],
    );
    const scrollTop = useHeaderScroll(
        scrollableParentRef,
        maxScrollTop,
        scrollingClip ? syncClippedTitleOffset : undefined,
    );
    const { headerHeight, imageEndScrollTop } = imageMeasurements;
    const collapseOpacity = 1 - getScrollProgress(scrollTop, imageFadeDistance);
    const titleSlots = getTitleSlots({
        title,
        measurements,
        scrollTop,
        titleFadeDistance,
        titleFadeStart,
        collapseOpacity,
        scrollingClip,
    });
    const contentHiddenWithImage =
        title.mode === 'fade-with-image' && titleSlots.bottomContent?.hidden === true;
    const isNavigationFilled =
        isContentUnderImage &&
        (title.mode === 'fade'
            ? titleSlots.compactContent?.hidden === false
            : imageEndScrollTop > 0 && scrollTop >= imageEndScrollTop);
    const headerScrollStyle: CSSProperties = clips
        ? { clipPath: getHeaderClipPath(scrollTop, clipDistance) }
        : { top: -stickyDistance };

    return {
        collapseOpacity,
        contentHiddenWithImage,
        fadingBackground: withFadingHeaderBackground
            ? { height: compactHeaderHeight, opacity: getScrollProgress(scrollTop, headerHeight) }
            : undefined,
        headerHeight,
        headerScrollStyle,
        imageUnderRef,
        isNavigationFilled,
        stickyNavigationRef,
        titleSlots,
    };
};
