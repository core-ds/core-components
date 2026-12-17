import { type RefObject, useRef, useState } from 'react';

import { useLayoutEffect_SAFE_FOR_SSR } from '@alfalab/hooks';

import { type HeaderTitle } from './header-layout';
import { observeLayout } from './observe-layout';
import { ADDONS_HEIGHT } from './title-transition';

const NAVIGATION_BOTTOM_GAP = 8;

type ContentCollapseMeasurementsParams = {
    headerRef: RefObject<HTMLDivElement>;
    mainLineRef: RefObject<HTMLDivElement>;
    title: HeaderTitle;
};

export type ContentCollapseMeasurements = {
    clipContentRef: RefObject<HTMLDivElement>;
    clipExitDistance: number;
    clipDistance: number;
    bottomContentRef: RefObject<HTMLDivElement>;
    bottomContentHeight: number;
    centeredContentRef: RefObject<HTMLDivElement>;
    centeredContentExtra: number;
};

export const useContentCollapseMeasurements = ({
    headerRef,
    mainLineRef,
    title,
}: ContentCollapseMeasurementsParams): ContentCollapseMeasurements => {
    const showContentBelow = title.position === 'below';
    const withClipCollapse = title.mode === 'clip';
    const withTitleFade = title.mode === 'fade';
    const withCenteredContent = withClipCollapse || withTitleFade;
    const [clipExitDistance, setClipExitDistance] = useState(0);
    const [clipHeaderExcess, setClipHeaderExcess] = useState(0);
    const [bottomContentHeight, setBottomContentHeight] = useState(0);
    const [centeredContentExtra, setCenteredContentExtra] = useState(0);
    const clipContentRef = useRef<HTMLDivElement>(null);
    const bottomContentRef = useRef<HTMLDivElement>(null);
    const centeredContentRef = useRef<HTMLDivElement>(null);

    useLayoutEffect_SAFE_FOR_SSR(() => {
        const header = headerRef.current;
        const mainLine = mainLineRef.current;
        const content = clipContentRef.current;

        if (!withClipCollapse || !header || !mainLine || !content) {
            return undefined;
        }

        const measure = () => {
            const contentOffsetTop =
                content.offsetParent === mainLine
                    ? mainLine.offsetTop + content.offsetTop
                    : content.offsetTop;

            setClipExitDistance(contentOffsetTop + content.offsetHeight);
            setClipHeaderExcess(
                Math.max(
                    0,
                    header.offsetHeight -
                        mainLine.offsetTop -
                        ADDONS_HEIGHT -
                        NAVIGATION_BOTTOM_GAP,
                ),
            );
        };

        return observeLayout(measure, [header, content]);
    }, [headerRef, mainLineRef, withClipCollapse, showContentBelow]);

    useLayoutEffect_SAFE_FOR_SSR(() => {
        const content = bottomContentRef.current;

        if (!withTitleFade || !content) {
            return undefined;
        }

        const measure = () => setBottomContentHeight(content.offsetHeight);

        return observeLayout(measure, [content]);
    }, [withTitleFade]);

    useLayoutEffect_SAFE_FOR_SSR(() => {
        const content = centeredContentRef.current;

        if (!withCenteredContent || !content) {
            return undefined;
        }

        const measure = () =>
            setCenteredContentExtra(Math.max(0, content.offsetHeight - ADDONS_HEIGHT));

        return observeLayout(measure, [content]);
    }, [withCenteredContent]);

    return {
        clipContentRef,
        clipExitDistance,
        clipDistance: Math.max(0, clipHeaderExcess - centeredContentExtra),
        bottomContentRef,
        bottomContentHeight,
        centeredContentRef,
        centeredContentExtra,
    };
};
