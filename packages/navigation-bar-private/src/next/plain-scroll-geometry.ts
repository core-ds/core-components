import { type PlainHeaderLayout } from './header-layout';
import { ADDONS_HEIGHT, getClipScrollLimit, getTitleCollapseGeometry } from './title-transition';
import { type ContentCollapseMeasurements } from './use-content-collapse-measurements';

type PlainScrollMeasurements = Pick<
    ContentCollapseMeasurements,
    'bottomContentHeight' | 'centeredContentExtra' | 'clipDistance' | 'clipExitDistance'
>;

export const getPlainScrollGeometry = (
    navigation: PlainHeaderLayout['navigation'],
    {
        bottomContentHeight,
        centeredContentExtra,
        clipDistance,
        clipExitDistance,
    }: PlainScrollMeasurements,
) => {
    const { collapseDistance, titleFadeDistance } = getTitleCollapseGeometry(
        bottomContentHeight,
        centeredContentExtra,
    );
    let scrollLimit: number | undefined;

    if (navigation === 'clip') {
        scrollLimit = getClipScrollLimit(clipExitDistance, clipDistance);
    } else if (navigation === 'sticky-row') {
        scrollLimit = titleFadeDistance + ADDONS_HEIGHT;
    }

    return { collapseDistance, titleFadeDistance, scrollLimit };
};
