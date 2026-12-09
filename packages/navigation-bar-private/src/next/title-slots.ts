import { type HeaderTitle } from './header-layout';
import { getClippedTitle, getClippedTitleOffset, getTitleFade } from './title-transition';
import { type TitleSlots } from './types';
import { type ContentCollapseMeasurements } from './use-content-collapse-measurements';

import styles from './index.module.css';

type TitleSlotsParams = {
    title: HeaderTitle;
    measurements: ContentCollapseMeasurements;
    scrollTop: number;
    titleFadeDistance: number;
    titleFadeStart?: number;
    compactTop?: string;
    collapseOpacity?: number;
    scrollingClip?: boolean;
};

const getClippedTitleSlots = (
    position: 'row' | 'below',
    { measurements, scrollTop, collapseOpacity, scrollingClip }: TitleSlotsParams,
): TitleSlots => {
    const { clipContentRef, clipExitDistance, centeredContentRef } = measurements;
    const clippedTitle = getClippedTitle(scrollTop, clipExitDistance);
    const expandedContent = {
        hidden: clippedTitle.expandedHidden,
        style: {
            opacity: collapseOpacity,
            transform: scrollingClip
                ? 'translate3d(0, 0, 0)'
                : `translateY(${getClippedTitleOffset(scrollTop, clipExitDistance)}px)`,
            ...(scrollingClip && { willChange: 'transform' }),
        },
        wrapperRef: clipContentRef,
    };

    return {
        ...(position === 'row'
            ? { mainContent: expandedContent }
            : { bottomContent: expandedContent }),
        compactContent: {
            hidden: clippedTitle.compactHidden,
            style: { opacity: clippedTitle.compactOpacity },
            wrapperRef: centeredContentRef,
        },
    };
};

const getFadingTitleSlots = (
    crossfade: boolean | undefined,
    {
        measurements,
        scrollTop,
        titleFadeStart = 0,
        titleFadeDistance,
        compactTop,
    }: TitleSlotsParams,
): TitleSlots => {
    const titleFade = getTitleFade(scrollTop, titleFadeStart, titleFadeDistance, crossfade);

    return {
        compactContent: {
            hidden: titleFade.compactHidden,
            style: { opacity: titleFade.compactOpacity, top: compactTop },
            wrapperRef: measurements.centeredContentRef,
        },
        bottomContent: {
            extraClassName: styles.underAddons,
            hidden: titleFade.expandedHidden,
            style: { opacity: titleFade.expandedOpacity },
            wrapperRef: measurements.bottomContentRef,
        },
    };
};

export const getTitleSlots = (params: TitleSlotsParams): TitleSlots => {
    const { title, collapseOpacity } = params;

    switch (title.mode) {
        case 'static':
            return title.position === 'row' ? { mainContent: {} } : { bottomContent: {} };
        case 'clip':
            return getClippedTitleSlots(title.position, params);
        case 'fade':
            return getFadingTitleSlots(title.crossfade, params);
        case 'fade-with-image':
            return {
                bottomContent: {
                    hidden: collapseOpacity === 0 || undefined,
                    style: { opacity: collapseOpacity },
                },
            };
        default:
            return {};
    }
};
