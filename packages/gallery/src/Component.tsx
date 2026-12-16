import React, { type FC, type MouseEvent, useCallback, useEffect, useState } from 'react';
import cn from 'classnames';
import type SwiperCore from 'swiper';

import { BaseModal } from '@alfalab/core-components-base-modal';
import { useIsDesktop } from '@alfalab/core-components-mq';

import { BottomButton } from './components/bottom-button';
import { Single } from './components/image-viewer/single';
import { Subtitles } from './components/subtitles';
import { useGalleryNavigation } from './hooks/use-gallery-navigation';
import { Header, HeaderMobile, ImageViewer, InfoBar, NavigationBar } from './components';
import { SWIPE_THRESHOLD } from './constants';
import { GalleryContext } from './context';
import {
    type GalleryCustomButton,
    type GalleryImage,
    type GalleryPaginationConfig,
    type ImageMeta,
} from './types';

import styles from './index.module.css';

export type { GalleryPaginationConfig } from './types';

export type GalleryProps = {
    /**
     * Управление видимостью
     */
    open: boolean;

    /**
     * Массив изображений
     */
    images: GalleryImage[];

    /**
     * Зациклить галерею
     * @default true
     */
    loop?: boolean;

    /**
     * Индекс открытого изображение
     * @default 0
     */
    initialSlide?: number;

    /**
     * Обработчик закрытия
     */
    onClose: () => void;

    /**
     * Индекс текущего изображения
     */
    slideIndex?: number;

    /**
     * Обработчик изменения текущего изображения
     */
    onSlideIndexChange?: (index: number) => void;

    /**
     * Дополнительный класс для попапа
     */
    popupClassName?: string;

    /**
     * Дополнительные кнопки в шапке галереи, до 3
     */
    customButtons?: GalleryCustomButton[] & { length: 1 | 2 | 3 };

    /**
     * Настройки пагинации галереи
     */
    paginationConfig?: GalleryPaginationConfig;
};

const DEFAULT_FULL_SCREEN = false;
const DEFAULT_MUTED_VIDEO = true;
const DEFAULT_PLAYING_VIDEO = true;
const DEFAULT_HIDE_NAVIGATION = false;

const Backdrop = () => null;

const getSwiperInitialSlide = (
    paginationEnabled: boolean,
    uncontrolled: boolean,
    initialSlide: number,
    currentSlideIndex: number,
) => {
    if (paginationEnabled || !uncontrolled) {
        return currentSlideIndex;
    }

    return initialSlide;
};

export const Gallery: FC<GalleryProps> = ({
    open,
    images,
    slideIndex,
    initialSlide = 0,
    loop = true,
    onClose,
    onSlideIndexChange,
    popupClassName,
    customButtons,
    paginationConfig,
}) => {
    const currentSlideIndexState = useState(initialSlide);
    const uncontrolled = slideIndex === undefined;
    const [currentSlideIndex, setCurrentSlideIndex] = uncontrolled
        ? currentSlideIndexState
        : [slideIndex, onSlideIndexChange];

    const [swiper, setSwiper] = useState<SwiperCore>();
    const [imagesMeta, setImagesMeta] = useState<ImageMeta[]>([]);
    const [fullScreen, setFullScreen] = useState<boolean>(DEFAULT_FULL_SCREEN);
    const [mutedVideo, setMutedVideo] = useState<boolean>(DEFAULT_MUTED_VIDEO);
    const [playingVideo, setPlayingVideo] = useState<boolean>(DEFAULT_PLAYING_VIDEO);
    const [hideNavigation, setHideNavigation] = useState<boolean>(DEFAULT_HIDE_NAVIGATION);
    const [swipeY, setSwipeY] = useState<number>(0);

    const isDesktop = useIsDesktop();

    const isCurrentVideo = !!imagesMeta[currentSlideIndex]?.player?.current;

    const bottomButton = images[currentSlideIndex]?.bottomButton;

    const slideTo = useCallback(
        (index: number) => {
            if (images[index]) {
                setCurrentSlideIndex?.(index);

                if (swiper) {
                    setPlayingVideo(true);
                    swiper.slideTo(index);
                }
            }
        },
        [images, setCurrentSlideIndex, swiper],
    );

    const { navigation, pagination } = useGalleryNavigation({
        state: { currentSlideIndex, images },
        actions: { setCurrentSlideIndex, slideTo },
        options: { loop, paginationConfig },
    });
    const { canSlideNext, canSlidePrev, slideNext, slidePrev } = navigation;

    const setImageMeta = useCallback((meta: ImageMeta, index: number) => {
        setImagesMeta((prevImagesMeta) => {
            const nextImagesMeta = prevImagesMeta.slice();

            nextImagesMeta[index] = meta;

            return nextImagesMeta;
        });
    }, []);

    const handleBottomButtonClick = useCallback(
        (e: MouseEvent) => {
            e.stopPropagation();
            if (bottomButton?.onClick) {
                bottomButton.onClick(e);
            }
        },
        [bottomButton],
    );

    const handleClose = useCallback(() => {
        onClose();

        if (uncontrolled) {
            setCurrentSlideIndex?.(initialSlide);
        }

        setFullScreen(false);
    }, [initialSlide, onClose, setCurrentSlideIndex, uncontrolled]);

    const handleEscapeKeyDown = () => {
        if (fullScreen) {
            setFullScreen(false);
        } else {
            handleClose();
        }
    };

    const handleKeyDown = useCallback(
        (event: KeyboardEvent) => {
            if (!open || fullScreen) {
                return;
            }

            switch (event.key) {
                case 'ArrowLeft':
                    slidePrev();
                    break;
                case 'ArrowRight':
                    slideNext();
                    break;
            }
        },
        [fullScreen, open, slideNext, slidePrev],
    );

    const onUnmount = useCallback(() => {
        setPlayingVideo(DEFAULT_PLAYING_VIDEO);
        setMutedVideo(DEFAULT_MUTED_VIDEO);
    }, [setPlayingVideo]);

    useEffect(() => {
        if (swiper && !swiper.destroyed && swiper.activeIndex !== currentSlideIndex) {
            swiper.slideTo(currentSlideIndex, 0);
        }
    }, [currentSlideIndex, swiper]);

    useEffect(() => {
        if (!open) {
            setSwipeY(0);
        }
    }, [open]);

    useEffect(() => {
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [handleKeyDown]);

    useEffect(() => {
        if (!open) {
            return undefined;
        }

        let startX = 0;
        let startY = 0;
        let lockedDirection: 'horizontal' | 'vertical' | null = null;
        const directionLockThreshold = 10;

        const abortController = new AbortController();
        const { signal } = abortController;

        document.addEventListener(
            'touchstart',
            (e) => {
                startX = e.touches[0].clientX;
                startY = e.touches[0].clientY;
                lockedDirection = null;
            },
            { signal },
        );

        document.addEventListener(
            'touchmove',
            (e) => {
                const currentX = e.touches[0].clientX;
                const currentY = e.touches[0].clientY;
                const deltaX = currentX - startX;
                const deltaY = currentY - startY;
                const absX = Math.abs(deltaX);
                const absY = Math.abs(deltaY);

                if (
                    lockedDirection !== 'horizontal' &&
                    absX > absY &&
                    absX > directionLockThreshold
                ) {
                    lockedDirection = 'horizontal';
                    setSwipeY(0);
                } else if (!lockedDirection) {
                    if (absY > absX && absY > directionLockThreshold) {
                        lockedDirection = 'vertical';
                    } else {
                        return;
                    }
                }

                if (lockedDirection === 'horizontal') {
                    return;
                }

                if (deltaY <= 0) {
                    setSwipeY(0);

                    return;
                }

                setSwipeY(deltaY);

                if (deltaY > SWIPE_THRESHOLD) {
                    setSwipeY(0);
                    onClose();
                }
            },
            { signal },
        );

        document.addEventListener(
            'touchend',
            () => {
                lockedDirection = null;
                setSwipeY(0);
            },
            { signal },
        );

        return () => {
            abortController.abort();
        };
    }, [onClose, open]);

    useEffect(() => {
        if (pagination.loadingDirection) {
            setImagesMeta([]);
        }
    }, [pagination.loadingDirection]);

    const singleSlide = images.length === 1;
    const isSingleSlide = singleSlide && !pagination.enabled;

    const showNavigationBar = !singleSlide && !fullScreen;

    // eslint-disable-next-line react/jsx-no-constructed-context-values
    const galleryContext: GalleryContext = {
        view: isDesktop ? 'desktop' : 'mobile',
        singleSlide,
        pagination: {
            enabled: pagination.enabled,
            canSlideNext,
            canSlidePrev,
            loadingDirection: pagination.loadingDirection,
            error: pagination.error,
            retry: pagination.retry,
        },
        currentSlideIndex,
        images,
        imagesMeta,
        fullScreen,
        initialSlide: getSwiperInitialSlide(
            pagination.enabled,
            uncontrolled,
            initialSlide,
            currentSlideIndex,
        ),
        setFullScreen,
        playingVideo,
        setPlayingVideo,
        mutedVideo,
        setMutedVideo,
        hideNavigation,
        setHideNavigation,
        setImageMeta,
        slideNext,
        slidePrev,
        slideTo,
        getSwiper: () => swiper,
        setSwiper,
        onClose: handleClose,
        setCurrentSlideIndex,
        getCurrentImage: () => images[currentSlideIndex],
        getCurrentImageMeta: () => imagesMeta[currentSlideIndex],
        customButtons,
    };

    return (
        <GalleryContext.Provider value={galleryContext}>
            <BaseModal
                open={open}
                className={cn(styles.modal, popupClassName)}
                onEscapeKeyDown={handleEscapeKeyDown}
                Backdrop={Backdrop}
                onUnmount={onUnmount}
            >
                <div
                    data-content-area={true}
                    style={{
                        transform: `translateY(${swipeY}px)`,
                    }}
                    className={cn(styles.container, {
                        [styles.mobile]: !isDesktop,
                    })}
                >
                    {isDesktop ? <Header /> : <HeaderMobile />}
                    {isSingleSlide ? <Single /> : <ImageViewer />}
                    <nav
                        className={cn({
                            [styles.navigationVideo]: isCurrentVideo && !isDesktop,
                            [styles.hide]:
                                (showNavigationBar && hideNavigation && !isDesktop) ||
                                pagination.loadingDirection,
                            [styles.hideInfo]: !showNavigationBar && hideNavigation && !isDesktop,
                        })}
                    >
                        {!isDesktop && <Subtitles />}
                        {isCurrentVideo && !isDesktop && bottomButton && (
                            <BottomButton
                                bottomButton={bottomButton}
                                onClick={handleBottomButtonClick}
                                className={styles.bottomButton}
                            />
                        )}

                        {showNavigationBar && !pagination.error && <NavigationBar />}
                        {!isDesktop && <InfoBar />}
                    </nav>
                </div>
            </BaseModal>
        </GalleryContext.Provider>
    );
};
