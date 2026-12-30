import { type ImageHeaderLayout } from './header-layout';
import { ADDONS_HEIGHT, getClipScrollLimit } from './title-transition';
import { type ImageHeaderMeasurements } from './use-image-header-measurements';

type ImageScrollGeometryParams = ImageHeaderMeasurements & {
    centeredContentExtra: number;
    clipDistance: number;
    clipExitDistance: number;
    layout: Pick<ImageHeaderLayout, 'navigation' | 'title' | 'imageLayer'>;
    titleFadeDistance: number;
    withFadingHeaderBackground: boolean;
};

export const getImageScrollGeometry = ({
    centeredContentExtra,
    clipDistance,
    clipExitDistance,
    headerHeight,
    heightBelowNavigation,
    imageEndScrollTop,
    layout: { navigation, title, imageLayer },
    titleFadeDistance,
    withFadingHeaderBackground,
}: ImageScrollGeometryParams) => {
    const withTitleFade = title.mode === 'fade';
    const withClipCollapse = navigation === 'clip';
    const stickyDistance = withTitleFade
        ? Math.max(0, heightBelowNavigation - centeredContentExtra)
        : heightBelowNavigation;
    const titleFadeStart = withTitleFade ? Math.max(0, stickyDistance - titleFadeDistance) : 0;
    const titleFadeEnd = withTitleFade ? titleFadeStart + titleFadeDistance + ADDONS_HEIGHT : 0;
    const collapseScrollLimit = withClipCollapse
        ? getClipScrollLimit(clipExitDistance, clipDistance)
        : Math.max(heightBelowNavigation, titleFadeEnd);
    const maxScrollTop = withFadingHeaderBackground
        ? Math.max(collapseScrollLimit, headerHeight)
        : collapseScrollLimit;
    const compactHeaderHeight = Math.max(
        0,
        headerHeight - (withClipCollapse ? clipDistance : stickyDistance),
    );
    let imageFadeDistance = heightBelowNavigation;

    if (imageLayer === 'in-flow') {
        imageFadeDistance = imageEndScrollTop;
    } else if (withClipCollapse) {
        imageFadeDistance = clipDistance;
    }

    return {
        compactHeaderHeight,
        imageFadeDistance,
        maxScrollTop,
        stickyDistance,
        titleFadeStart,
    };
};
