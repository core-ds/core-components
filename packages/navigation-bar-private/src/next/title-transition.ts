export const ADDONS_HEIGHT = 48;

export const getScrollProgress = (scroll: number, distance: number) =>
    distance > 0 ? Math.min(1, Math.max(0, scroll) / distance) : 0;

export const getTitleCollapseGeometry = (expandedHeight: number, compactExtraHeight: number) => {
    const collapseDistance = Math.max(0, expandedHeight - compactExtraHeight);

    return { collapseDistance, titleFadeDistance: Math.max(ADDONS_HEIGHT, collapseDistance) };
};

export const getTitleFade = (
    scrollTop: number,
    start: number,
    distance: number,
    crossfade = false,
) => {
    const titleScroll = scrollTop - start;
    const compactFadeStart = crossfade ? 0 : distance;
    const compactFadeDistance = crossfade ? distance : ADDONS_HEIGHT;

    return {
        expandedHidden: titleScroll > distance,
        expandedOpacity: 1 - getScrollProgress(titleScroll, distance),
        compactHidden: titleScroll <= compactFadeStart,
        compactOpacity: getScrollProgress(titleScroll - compactFadeStart, compactFadeDistance),
    };
};

export const getClippedTitleOffset = (scrollTop: number, exitDistance: number) =>
    -Math.min(scrollTop, exitDistance);

export const getClippedTitle = (scrollTop: number, exitDistance: number) => {
    const expandedHidden = exitDistance > 0 && scrollTop >= exitDistance;

    return {
        expandedHidden,
        compactHidden: !expandedHidden,
        compactOpacity: getScrollProgress(scrollTop - exitDistance, ADDONS_HEIGHT),
    };
};

export const getClipScrollLimit = (exitDistance: number, clipDistance: number) =>
    Math.max(exitDistance + ADDONS_HEIGHT, clipDistance);

export const getHeaderClipPath = (scrollTop: number, distance: number) =>
    distance > 0 ? `inset(0 0 ${Math.min(scrollTop, distance)}px 0)` : undefined;
