import React, { type CSSProperties, type RefObject } from 'react';
import cn from 'classnames';

import { type HeaderImage } from './types';

import styles from './index.module.css';

export const getImageSizeStyle = (image: HeaderImage): CSSProperties => ({
    aspectRatio: image.aspectRatio?.toString(),
    minHeight: image.height,
});

type NavigationImageProps = { image: HeaderImage } & (
    | { layer: 'scrolling'; height: number }
    | { layer: 'background'; opacity: number }
    | { layer: 'in-flow'; imageRef: RefObject<HTMLDivElement>; opacity?: number }
);

export const NavigationImage = (props: NavigationImageProps) => {
    const { image, layer } = props;
    const backgroundImage = `url(${image.src})`;

    if (layer === 'scrolling') {
        return (
            <div className={styles.scrollingImageAnchor} aria-hidden={true}>
                <div
                    className={styles.image}
                    style={{
                        ...getImageSizeStyle(image),
                        height: props.height || undefined,
                        backgroundImage,
                    }}
                />
            </div>
        );
    }

    if (layer === 'in-flow') {
        return (
            <div
                ref={props.imageRef}
                className={styles.imageUnder}
                style={{ ...getImageSizeStyle(image), backgroundImage, opacity: props.opacity }}
                aria-hidden={true}
            />
        );
    }

    return (
        <div
            className={styles.image}
            style={{ backgroundImage, opacity: props.opacity }}
            aria-hidden={true}
        />
    );
};

type FadingHeaderBackgroundProps = {
    className?: string;
    height: number;
    opacity: number;
};

export const FadingHeaderBackground = ({
    className,
    height,
    opacity,
}: FadingHeaderBackgroundProps) => (
    <div className={styles.headerBackgroundAnchor} aria-hidden={true}>
        <div
            className={cn(
                styles.scrollingHeaderBackground,
                className || styles.defaultHeaderBackground,
            )}
            style={{ height, opacity }}
        />
    </div>
);
