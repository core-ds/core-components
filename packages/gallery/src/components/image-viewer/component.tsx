import React, { type FC, type KeyboardEventHandler, useCallback, useContext, useMemo } from 'react';
import cn from 'classnames';
import { A11y, Controller, Zoom } from 'swiper/modules';
import { Swiper, type SwiperProps, SwiperSlide } from 'swiper/react';

import { useFocus } from '@alfalab/hooks';
import { ChevronBackHeavyMIcon } from '@alfalab/icons-glyph/ChevronBackHeavyMIcon';
import { ChevronForwardHeavyMIcon } from '@alfalab/icons-glyph/ChevronForwardHeavyMIcon';

import { GalleryContext } from '../../context';
import { getImageKey, isVideo, TestIds } from '../../utils';

import { useHandleImageViewer } from './hooks';
import { Slide } from './slide';

import styles from './index.module.css';

export const ImageViewer: FC = () => {
    const {
        images,
        imagesMeta,
        fullScreen,
        currentSlideIndex,
        initialSlide,
        setCurrentSlideIndex,
        getSwiper,
        setSwiper,
        slidePrev,
        slideNext,
        getCurrentImage,
        hideNavigation,
    } = useContext(GalleryContext);

    const { handleWrapperClick, isMobile, rightArrowRef, leftArrowRef } = useHandleImageViewer();

    const [leftArrowFocused] = useFocus(leftArrowRef, 'keyboard');
    const [rightArrowFocused] = useFocus(rightArrowRef, 'keyboard');

    const swiper = getSwiper();
    const currentImage = getCurrentImage();

    const handleSlideChange = useCallback(() => {
        setCurrentSlideIndex?.(swiper?.activeIndex ?? initialSlide);
    }, [setCurrentSlideIndex, swiper, initialSlide]);

    const handlePrevClick = () => {
        slidePrev();
    };

    const handleNextClick = () => {
        slideNext();
    };

    const handleArrowLeftKeyDown: KeyboardEventHandler = (event) => {
        if (event.key === 'Enter') {
            slidePrev();
        }
    };

    const handleArrowRightKeyDown: KeyboardEventHandler = (event) => {
        if (event.key === 'Enter') {
            slideNext();
        }
    };

    const swiperProps = useMemo<SwiperProps>(
        () => ({
            slidesPerView: 1,
            resizeObserver: true,
            effect: 'slide',
            className: cn(styles.swiper, {
                [styles.hidden]: fullScreen && !isVideo(currentImage?.src),
                [styles.fullScreenVideo]: fullScreen && isVideo(currentImage?.src),
                [styles.mobile]: isMobile,
                [styles.mobileVideo]: isMobile && isVideo(currentImage?.src),
                [styles.hiddenNavigation]: hideNavigation,
            }),
            modules: [A11y, Controller, Zoom],
            controller: { control: swiper },
            a11y: {
                slideRole: 'img',
            },
            initialSlide,
            simulateTouch: false,
            zoom: {
                maxRatio: 4,
                minRatio: 1,
                toggle: true,
                containerClass: styles.zoomContainer,
                zoomedSlideClass: 'zoomed-slide',
            },
            onSwiper: setSwiper,
            onSlideChange: handleSlideChange,
            lazyPreloadPrevNext: 1,
        }),
        [
            fullScreen,
            currentImage?.src,
            isMobile,
            swiper,
            initialSlide,
            setSwiper,
            handleSlideChange,
            hideNavigation,
        ],
    );

    const showControls = !fullScreen && !isMobile && !!images.length;

    return (
        <div
            className={cn(styles.component, {
                [styles.mobile]: isMobile,
                [styles.mobileVideo]: isMobile && isVideo(currentImage?.src),
                [styles.hiddenNavigation]: hideNavigation,
            })}
            aria-hidden={true}
            onClick={handleWrapperClick}
        >
            {showControls && (
                <div
                    className={cn(styles.arrow, {
                        [styles.focused]: leftArrowFocused,
                    })}
                    onClick={handlePrevClick}
                    role='button'
                    onKeyDown={handleArrowLeftKeyDown}
                    tabIndex={0}
                    ref={leftArrowRef}
                    aria-label='Предыдущее изображение'
                    data-test-id={TestIds.PREV_SLIDE_BUTTON}
                >
                    <ChevronBackHeavyMIcon />
                </div>
            )}

            {fullScreen && currentImage && !isVideo(currentImage.src) && (
                <div className={styles.fullScreenFrame}>
                    <Slide
                        isActive={true}
                        image={currentImage}
                        meta={imagesMeta[currentSlideIndex]}
                        index={currentSlideIndex}
                        slideVisible={false}
                        fullScreen={true}
                    />
                </div>
            )}

            <div
                className={cn(styles.swiperFrame, {
                    [styles.mobile]: isMobile,
                    [styles.mobileVideo]: isMobile && isVideo(currentImage?.src),
                    [styles.fullScreenFrame]: fullScreen,
                    [styles.hiddenFrame]: fullScreen && !isVideo(currentImage?.src),
                })}
            >
                <Swiper {...swiperProps}>
                    {images.map((image, index) => {
                        const meta = imagesMeta[index];

                        const slideVisible = index === currentSlideIndex;

                        return (
                            <SwiperSlide
                                key={getImageKey(image, index)}
                                style={{
                                    pointerEvents: slideVisible ? 'auto' : 'none',
                                    transitionProperty: 'opacity',
                                }}
                            >
                                {({ isActive }) => (
                                    <Slide
                                        isActive={isActive}
                                        image={image}
                                        meta={meta}
                                        index={index}
                                        slideVisible={slideVisible}
                                        fullScreen={fullScreen && isVideo(image.src)}
                                    />
                                )}
                            </SwiperSlide>
                        );
                    })}
                </Swiper>
            </div>

            {showControls && (
                <div
                    className={cn(styles.arrow, {
                        [styles.focused]: rightArrowFocused,
                    })}
                    onClick={handleNextClick}
                    role='button'
                    onKeyDown={handleArrowRightKeyDown}
                    tabIndex={0}
                    ref={rightArrowRef}
                    aria-label='Следующее изображение'
                    data-test-id={TestIds.NEXT_SLIDE_BUTTON}
                >
                    <ChevronForwardHeavyMIcon />
                </div>
            )}
        </div>
    );
};
