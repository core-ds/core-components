import React, {
    type CSSProperties,
    type FC,
    type MouseEvent,
    useCallback,
    useEffect,
    useState,
} from 'react';
import cn from 'classnames';
import type SwiperCore from 'swiper';

import { BaseModal } from '@alfalab/core-components-base-modal';
import { useIsDesktop } from '@alfalab/core-components-mq';

import { BottomButton } from './components/bottom-button';
import { Single } from './components/image-viewer/single';
import { Subtitles } from './components/subtitles';
import { Header, HeaderMobile, ImageViewer, InfoBar, NavigationBar } from './components';
import { SWIPE_THRESHOLD } from './constants';
import { GalleryContext } from './context';
import { type GalleryCustomButton, type GalleryImage, type ImageMeta } from './types';

import styles from './index.module.css';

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
     * Включает белую цветовую схему. По умолчанию используется чёрная схема
     * @default false
     */
    inverted?: boolean;

    /**
     * Делает фон галереи полупрозрачным на десктопе в обеих цветовых схемах
     * @default false
     */
    transparent?: boolean;

    /**
     * Показывать название текущего изображения или видео
     * @default true
     */
    showTitle?: boolean;

    /**
     * Показывать номер текущего слайда и общее количество слайдов
     * @default true
     */
    showCounter?: boolean;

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
     * Дополнительная кнопка в шапке галереи
     */
    customButton?: GalleryCustomButton;
};

const DEFAULT_FULL_SCREEN = false;
const DEFAULT_MUTED_VIDEO = true;
const DEFAULT_PLAYING_VIDEO = true;
const DEFAULT_HIDE_NAVIGATION = false;

const TransparentBackdrop: FC<{ className?: string; style?: CSSProperties }> = ({
    className,
    style,
}) => (
    <div aria-hidden={true} className={cn(styles.transparentBackdrop, className)} style={style} />
);

export const Gallery: FC<GalleryProps> = ({
    open,
    images,
    inverted = false,
    transparent = false,
    showTitle = true,
    showCounter = true,
    slideIndex,
    initialSlide = 0,
    loop = true,
    onClose,
    onSlideIndexChange,
    popupClassName,
    customButton,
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
    const showTransparentBackdrop = isDesktop && transparent;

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

    const slideNext = useCallback(() => {
        const lastIndex = images.length - 1;

        let nextIndex = currentSlideIndex + 1;

        if (nextIndex >= images.length) {
            nextIndex = loop ? 0 : lastIndex;
        }

        slideTo(nextIndex);
    }, [images.length, loop, currentSlideIndex, slideTo]);

    const slidePrev = useCallback(() => {
        const lastIndex = images.length - 1;

        let nextIndex = currentSlideIndex - 1;

        if (nextIndex < 0) {
            nextIndex = loop ? lastIndex : 0;
        }

        slideTo(nextIndex);
    }, [images.length, loop, currentSlideIndex, slideTo]);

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
        if (!uncontrolled && !swiper?.destroyed) {
            swiper?.slideTo(currentSlideIndex);
        }
    }, [uncontrolled, currentSlideIndex, swiper]);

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

                if (!lockedDirection) {
                    const absX = Math.abs(deltaX);
                    const absY = Math.abs(deltaY);

                    if (absX > absY && absX > directionLockThreshold) {
                        lockedDirection = 'horizontal';
                    } else if (absY > absX && absY > directionLockThreshold) {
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

    const singleSlide = images.length === 1;

    const showNavigationBar = !singleSlide && !fullScreen;

    // eslint-disable-next-line react/jsx-no-constructed-context-values
    const galleryContext: GalleryContext = {
        view: isDesktop ? 'desktop' : 'mobile',
        inverted,
        showTitle,
        showCounter,
        singleSlide,
        currentSlideIndex,
        images,
        imagesMeta,
        fullScreen,
        initialSlide: uncontrolled ? initialSlide : currentSlideIndex,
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
        customButton,
    };

    return (
        <GalleryContext.Provider value={galleryContext}>
            <BaseModal
                open={open}
                className={cn(styles.modal, popupClassName)}
                onEscapeKeyDown={handleEscapeKeyDown}
                Backdrop={TransparentBackdrop}
                backdropProps={{
                    shouldRender: showTransparentBackdrop,
                    className: cn({ [styles.invertedBackdrop]: inverted }),
                }}
                onUnmount={onUnmount}
            >
                <div
                    data-content-area={true}
                    data-gallery-inverted={inverted || undefined}
                    data-gallery-transparent={showTransparentBackdrop}
                    style={{
                        transform: `translateY(${swipeY}px)`,
                    }}
                    className={cn(styles.container, {
                        [styles.mobile]: !isDesktop,
                    })}
                >
                    {isDesktop ? <Header /> : <HeaderMobile />}
                    {images.length === 1 ? <Single /> : <ImageViewer />}
                    <nav
                        className={cn({
                            [styles.navigationVideo]: isCurrentVideo && !isDesktop,
                            [styles.hide]: showNavigationBar && hideNavigation && !isDesktop,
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

                        {showNavigationBar && <NavigationBar />}
                        {!isDesktop && <InfoBar />}
                    </nav>
                </div>
            </BaseModal>
        </GalleryContext.Provider>
    );
};
