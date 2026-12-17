import React, { forwardRef, useRef } from 'react';
import cn from 'classnames';

import { type ImageHeaderLayout } from './header-layout';
import { NavigationBarLayout } from './navigation-bar-layout';
import { FadingHeaderBackground, getImageSizeStyle, NavigationImage } from './navigation-image';
import { type NavigationBarLayoutProps } from './types';
import { useImageHeaderScroll } from './use-image-header-scroll';

import styles from './index.module.css';

type NavigationBarWithImageProps = NavigationBarLayoutProps & {
    layout: ImageHeaderLayout;
    headerBackgroundClassName?: string;
};

export const NavigationBarWithImage = forwardRef<HTMLDivElement, NavigationBarWithImageProps>(
    ({ headerBackgroundClassName, layout, scrollableParentRef, ...viewProps }, ref) => {
        const { image, imageLayer, title } = layout;
        const { contentProps } = viewProps;
        const headerRef = useRef<HTMLDivElement>(null);
        const mainLineRef = useRef<HTMLDivElement>(null);
        const {
            collapseOpacity,
            contentHiddenWithImage,
            fadingBackground,
            headerHeight,
            headerScrollStyle,
            imageUnderRef,
            isNavigationFilled,
            stickyNavigationRef,
            titleSlots,
        } = useImageHeaderScroll({
            layout,
            headerRef,
            mainLineRef,
            scrollableParentRef,
            hasTitle: Boolean(contentProps.title),
        });
        const isContentUnderImage = imageLayer === 'in-flow';
        const isScrollingImage = imageLayer === 'scrolling';
        const withTitleFade = title.mode === 'fade';

        return (
            <NavigationBarLayout
                {...viewProps}
                ref={ref}
                headerRef={headerRef}
                mainLineRef={mainLineRef}
                layout={layout}
                titleSlots={titleSlots}
                headerClassName={cn(styles.withImage, {
                    [styles.withContentUnderImage]: isContentUnderImage,
                    [styles.withTitleUnderImage]: withTitleFade,
                })}
                headerStyle={{
                    ...(!isContentUnderImage && getImageSizeStyle(image)),
                    ...headerScrollStyle,
                    ...(isScrollingImage && { backgroundColor: 'transparent' }),
                    ...(contentHiddenWithImage && { pointerEvents: 'none' }),
                }}
                rowClassName={cn({ [styles.mainLineWithImageBg]: !isNavigationFilled })}
                bottomAddonsStyle={{
                    opacity: isContentUnderImage ? undefined : collapseOpacity,
                    visibility: contentHiddenWithImage ? 'hidden' : undefined,
                }}
                stickyNavigationRef={stickyNavigationRef}
                scrollingImage={
                    isScrollingImage && (
                        <NavigationImage image={image} layer='scrolling' height={headerHeight} />
                    )
                }
                background={
                    <React.Fragment>
                        {fadingBackground && (
                            <FadingHeaderBackground
                                {...fadingBackground}
                                className={headerBackgroundClassName}
                            />
                        )}
                        {imageLayer === 'background' && (
                            <NavigationImage
                                image={image}
                                layer='background'
                                opacity={collapseOpacity}
                            />
                        )}
                    </React.Fragment>
                }
                imageUnder={
                    isContentUnderImage && (
                        <NavigationImage
                            image={image}
                            layer='in-flow'
                            imageRef={imageUnderRef}
                            opacity={withTitleFade ? undefined : collapseOpacity}
                        />
                    )
                }
            />
        );
    },
);

NavigationBarWithImage.displayName = 'NavigationBarWithImage';
