import { type ReactNode } from 'react';

import { type HeaderImage, type HeaderMode } from './types';

export type HeaderTitle =
    | { mode: 'none'; position: 'none' }
    | { mode: 'static' | 'clip'; position: 'row' | 'below' }
    | { mode: 'fade'; position: 'below'; crossfade?: boolean }
    | { mode: 'fade-with-image'; position: 'below' };

export type PlainHeaderLayout = {
    kind: 'plain';
    navigation: 'static' | 'sticky-row' | 'clip';
    title: HeaderTitle;
};

type ImageLayer = 'scrolling' | 'background' | 'in-flow';

export type ImageHeaderLayout = {
    kind: 'image';
    image: HeaderImage;
    imageLayer: ImageLayer;
    title: HeaderTitle;
    navigation: 'sticky-row' | 'sticky-group' | 'clip';
};

export type HeaderLayout = PlainHeaderLayout | ImageHeaderLayout;

type HeaderLayoutParams = {
    headerMode: HeaderMode;
    image?: HeaderImage;
    hasLeftPart: boolean;
    hasBottomAddons: boolean;
    title?: ReactNode;
    subtitle?: ReactNode;
    children?: ReactNode;
};

type ContentKind = 'none' | 'standard' | 'custom';

type HeaderLayoutOptions = Pick<HeaderLayoutParams, 'image' | 'hasLeftPart' | 'hasBottomAddons'> & {
    contentKind: ContentKind;
};

const NO_TITLE = { mode: 'none', position: 'none' } as const;

const getLeftLayoutWithoutImage = (
    hasLeftPart: boolean,
    contentKind: ContentKind,
): PlainHeaderLayout => {
    if (hasLeftPart) {
        return {
            kind: 'plain',
            navigation: 'sticky-row',
            title:
                contentKind === 'none'
                    ? NO_TITLE
                    : { mode: 'fade', position: 'below', crossfade: contentKind === 'custom' },
        };
    }

    if (contentKind === 'none') {
        return { kind: 'plain', navigation: 'static', title: NO_TITLE };
    }

    return { kind: 'plain', navigation: 'clip', title: { mode: 'clip', position: 'row' } };
};

const getLeftLayout = ({ image, hasLeftPart, contentKind }: HeaderLayoutOptions): HeaderLayout => {
    if (!image) {
        return getLeftLayoutWithoutImage(hasLeftPart, contentKind);
    }

    const imageLayout = { kind: 'image', image } as const;

    if (image.contentPlacement === 'under') {
        return {
            ...imageLayout,
            navigation: 'sticky-row',
            imageLayer: 'in-flow',
            title: contentKind === 'none' ? NO_TITLE : { mode: 'fade', position: 'below' },
        };
    }

    if (contentKind === 'none') {
        return {
            ...imageLayout,
            navigation: 'sticky-row',
            imageLayer: 'scrolling',
            title: NO_TITLE,
        };
    }

    if (contentKind === 'custom' && hasLeftPart) {
        return {
            ...imageLayout,
            navigation: 'sticky-row',
            imageLayer: 'scrolling',
            title: { mode: 'fade-with-image', position: 'below' },
        };
    }

    return {
        ...imageLayout,
        navigation: 'clip',
        imageLayer: contentKind === 'custom' ? 'background' : 'scrolling',
        title: { mode: 'clip', position: hasLeftPart ? 'below' : 'row' },
    };
};

const getCenteredLayout = ({
    image,
    hasBottomAddons,
    contentKind,
}: HeaderLayoutOptions): HeaderLayout => {
    const position = image?.contentPlacement === 'under' ? 'below' : 'row';
    const title: HeaderTitle = contentKind === 'none' ? NO_TITLE : { mode: 'static', position };

    if (!image) {
        return { kind: 'plain', navigation: 'static', title };
    }

    if (position === 'below') {
        return { kind: 'image', image, navigation: 'sticky-row', imageLayer: 'in-flow', title };
    }

    const hasCustomContent = contentKind === 'custom';

    return {
        kind: 'image',
        image,
        navigation: hasCustomContent && hasBottomAddons ? 'sticky-group' : 'sticky-row',
        imageLayer: hasCustomContent ? 'background' : 'scrolling',
        title,
    };
};

export const getHeaderLayout = ({
    headerMode,
    image,
    hasLeftPart,
    hasBottomAddons,
    title,
    subtitle,
    children,
}: HeaderLayoutParams): HeaderLayout => {
    let contentKind: ContentKind = 'none';

    if (title || children) {
        contentKind = title || subtitle ? 'standard' : 'custom';
    }

    const options = { image, hasLeftPart, hasBottomAddons, contentKind };

    return headerMode === 'left' ? getLeftLayout(options) : getCenteredLayout(options);
};
