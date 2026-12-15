import { createContext } from 'react';
import type SwiperCore from 'swiper';

import { type GalleryCustomButton, type GalleryImage, type ImageMeta } from './types';

export type GalleryContext = {
    view: 'desktop' | 'mobile';
    inverted: boolean;
    showTitle: boolean;
    showCounter: boolean;
    singleSlide: boolean;
    currentSlideIndex: number;
    images: GalleryImage[];
    imagesMeta: ImageMeta[];
    fullScreen: boolean;
    mutedVideo: boolean;
    playingVideo: boolean;
    hideNavigation: boolean;
    setHideNavigation: (hideNavigation: boolean) => void;
    initialSlide: number;
    setFullScreen: (fullScreen: boolean) => void;
    setMutedVideo: (muteVideo: boolean) => void;
    setPlayingVideo: (playingVideo: boolean) => void;
    setImageMeta: (meta: ImageMeta, index: number) => void;
    slideTo: (index: number) => void;
    slideNext: () => void;
    slidePrev: () => void;
    getSwiper: () => SwiperCore | undefined;
    setSwiper: (swiper: SwiperCore) => void;
    onClose: () => void;
    setCurrentSlideIndex?: (index: number) => void;
    getCurrentImage: () => GalleryImage | undefined;
    getCurrentImageMeta: () => ImageMeta | undefined;
    customButton?: GalleryCustomButton;
};

const mockFn = () => undefined;

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const GalleryContext = createContext<GalleryContext>({
    view: 'desktop',
    inverted: false,
    showTitle: true,
    showCounter: true,
    singleSlide: false,
    currentSlideIndex: 0,
    images: [],
    imagesMeta: [],
    fullScreen: false,
    mutedVideo: false,
    playingVideo: false,
    hideNavigation: false,
    setHideNavigation: mockFn,
    setMutedVideo: mockFn,
    setPlayingVideo: mockFn,
    initialSlide: 0,
    setFullScreen: mockFn,
    setImageMeta: mockFn,
    slideTo: mockFn,
    slideNext: mockFn,
    slidePrev: mockFn,
    getSwiper: mockFn,
    setSwiper: mockFn,
    onClose: mockFn,
    setCurrentSlideIndex: mockFn,
    getCurrentImage: mockFn,
    getCurrentImageMeta: mockFn,
});
