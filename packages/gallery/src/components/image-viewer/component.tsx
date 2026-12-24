import React, { type FC, useCallback, useContext, useMemo } from 'react';
import cn from 'classnames';
import { A11y, Controller } from 'swiper/modules';
import { Swiper, type SwiperProps, SwiperSlide } from 'swiper/react';

import { ArrowLeftLine24Icon } from '@alfalab/icons-glyph-26/ArrowLeftLine24Icon';
import { ArrowRightLine24Icon } from '@alfalab/icons-glyph-26/ArrowRightLine24Icon';

import { GalleryContext } from '../../context';
import { getImageKey, isVideo, TestIds } from '../../utils';
import { GalleryIconButton } from '../buttons';

import { Slide } from './slide';

import styles from './index.module.css';

export const ImageViewer: FC = () => {
    const {
        view,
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
    } = useContext(GalleryContext);

    const isMobile = view === 'mobile';

    const swiper = getSwiper();
    const currentImage = getCurrentImage();

    const handleSlideChange = useCallback(() => {
        setCurrentSlideIndex?.(swiper?.activeIndex ?? initialSlide);
    }, [setCurrentSlideIndex, swiper, initialSlide]);

    const swiperProps = useMemo<SwiperProps>(
        () => ({
            slidesPerView: 1,
            spaceBetween: 1,
            effect: 'slide',
            className: cn(styles.swiper, {
                [styles.hidden]: fullScreen && !isVideo(currentImage?.src),
                [styles.fullScreenVideo]: fullScreen && isVideo(currentImage?.src),
                [styles.mobile]: isMobile,
                [styles.mobileVideo]: isMobile && isVideo(currentImage?.src),
            }),
            modules: [A11y, Controller],
            controller: { control: swiper },
            a11y: {
                slideRole: 'img',
            },
            initialSlide,
            simulateTouch: false,
            zoom: { maxRatio: 4, minRatio: 1, toggle: true },
            onSwiper: setSwiper,
            onSlideChange: handleSlideChange,
            lazy: { loadPrevNext: true },
        }),
        [
            fullScreen,
            currentImage?.src,
            isMobile,
            swiper,
            initialSlide,
            setSwiper,
            handleSlideChange,
        ],
    );

    const showControls = !fullScreen && !isMobile && !!images.length;

    const swiperWidth = swiper?.width || 1;
    const swiperHeight = swiper?.height || swiper?.width || 1;

    const swiperAspectRatio = swiperWidth / swiperHeight;

    return (
        <div
            className={cn(styles.component, {
                [styles.mobile]: isMobile,
                [styles.mobileVideo]: isMobile && isVideo(currentImage?.src),
            })}
        >
            {showControls && (
                <GalleryIconButton
                    navigation={true}
                    icon={ArrowLeftLine24Icon}
                    onClick={slidePrev}
                    aria-label='Предыдущее изображение'
                    dataTestId={TestIds.PREV_SLIDE_BUTTON}
                />
            )}

            {fullScreen && currentImage && !isVideo(currentImage.src) && (
                <div aria-hidden={true} className={styles.fullScreenFrame}>
                    <Slide
                        isActive={true}
                        containerAspectRatio={swiperAspectRatio}
                        image={currentImage}
                        containerHeight={swiperHeight}
                        meta={imagesMeta[currentSlideIndex]}
                        index={currentSlideIndex}
                        imageAspectRatio={
                            (imagesMeta[currentSlideIndex]?.width || 1) /
                            (imagesMeta[currentSlideIndex]?.height || 1)
                        }
                        slideVisible={false}
                        fullScreen={true}
                    />
                </div>
            )}

            <div
                aria-hidden={true}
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

                        const imageWidth = meta?.width || 1;
                        const imageHeight = meta?.height || 1;

                        const imageAspectRatio = imageWidth / imageHeight;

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
                                        containerAspectRatio={swiperAspectRatio}
                                        image={image}
                                        containerHeight={swiperHeight}
                                        meta={meta}
                                        index={index}
                                        imageAspectRatio={imageAspectRatio}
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
                <GalleryIconButton
                    navigation={true}
                    icon={ArrowRightLine24Icon}
                    onClick={slideNext}
                    aria-label='Следующее изображение'
                    dataTestId={TestIds.NEXT_SLIDE_BUTTON}
                />
            )}
        </div>
    );
};
