import React, { type FC, type ReactNode, useCallback, useContext, useEffect, useRef } from 'react';
import cn from 'classnames';

import { Spinner } from '@alfalab/core-components-spinner';
import { TypographyText } from '@alfalab/core-components-typography';

import { GalleryContext } from '../../context';
import { type GalleryImage, type ImageMeta } from '../../types';
import { getImageAlt, isSmallImage, isVideo, TestIds } from '../../utils';

import { useHandleImageViewer } from './hooks';
import { NoImagePaths } from './paths';
import { Video } from './video';

import styles from './index.module.css';

type SlideInnerProps = {
    active: boolean;
    broken: boolean;
    loading: boolean;
    children: ReactNode;
    isVideoView?: boolean;
};

const SlideInner: FC<SlideInnerProps> = ({ children, broken, loading, isVideoView }) => {
    const content = broken ? (
        <div className={styles.brokenImgWrapper}>
            <div className={styles.brokenImgIcon}>
                <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='80'
                    height='80'
                    viewBox='0 0 80 80'
                    fill='none'
                >
                    <rect width='80' height='80' fill='none' />
                    <path
                        fillRule='evenodd'
                        clipRule='evenodd'
                        d={NoImagePaths.baseImage}
                        fill='#89898A'
                    />
                    <path d={NoImagePaths.triangleImage} fill='#89898A' />
                </svg>
            </div>

            <TypographyText view='primary-small' color='static-secondary-light'>
                Не удалось загрузить {isVideoView ? 'видео' : 'изображение'}
            </TypographyText>
        </div>
    ) : (
        children
    );

    return (
        <div className={cn(styles.slide, { [styles.slideLoading]: loading && !isVideoView })}>
            {broken ? <div className={styles.placeholder}>{content}</div> : content}
            <Spinner className={styles.spinner} preset={48} visible={loading} />
        </div>
    );
};

type SlideProps = {
    isActive: boolean;
    image: GalleryImage;
    meta?: ImageMeta;
    index: number;
    slideVisible: boolean;
    fullScreen?: boolean;
};

export const Slide: FC<SlideProps> = ({
    isActive,
    meta,
    image,
    index,
    slideVisible,
    fullScreen,
}) => {
    const { view, setHideNavigation, hideNavigation, getSwiper, singleSlide } =
        useContext(GalleryContext);
    const { handleLoad, handleLoadError } = useHandleImageViewer();

    const broken = Boolean(meta?.broken);
    const small = isSmallImage(meta);

    const handleImageRef = useCallback(
        (node: HTMLImageElement | null) => {
            if (node?.complete && node.naturalWidth > 0 && !meta) {
                handleLoad(
                    { currentTarget: node } as React.SyntheticEvent<HTMLImageElement>,
                    index,
                );
            }
        },
        [handleLoad, index, meta],
    );

    const swiper = view === 'mobile' && !singleSlide ? getSwiper() : undefined;
    const tapTimer = useRef<number>();

    const cancelTap = useCallback(() => {
        window.clearTimeout(tapTimer.current);
        tapTimer.current = undefined;
    }, []);

    const handleTap = useCallback(() => {
        if (tapTimer.current !== undefined) {
            cancelTap();

            return;
        }

        tapTimer.current = window.setTimeout(() => {
            tapTimer.current = undefined;
            setHideNavigation(!hideNavigation);
        }, 300);
    }, [cancelTap, hideNavigation, setHideNavigation]);

    useEffect(() => {
        if (!slideVisible || broken || isVideo(image.src)) return undefined;

        swiper?.on('tap', handleTap);

        return () => {
            swiper?.off('tap', handleTap);
            cancelTap();
        };
    }, [swiper, slideVisible, broken, image.src, handleTap, cancelTap]);

    if (isVideo(image.src)) {
        return (
            <SlideInner isVideoView={true} active={isActive} broken={broken} loading={!meta}>
                <Video
                    url={image.src}
                    index={index}
                    isActive={isActive}
                    className={cn({ [styles.fullScreenMedia]: fullScreen })}
                />
            </SlideInner>
        );
    }

    return (
        <SlideInner active={isActive} broken={broken} loading={!meta}>
            <div
                aria-hidden={true}
                onClick={swiper ? undefined : handleTap}
                className={styles.zoomContainer}
            >
                <img
                    ref={handleImageRef}
                    src={image.src}
                    alt={getImageAlt(image, index)}
                    className={cn('zoomed-slide', {
                        [styles.smallImage]: small,
                        [styles.image]: !small && meta,
                        [styles.mobile]: view === 'mobile',
                        [styles.fullScreenMedia]: fullScreen,
                    })}
                    onLoad={(event) => handleLoad(event, index)}
                    onError={() => handleLoadError(index)}
                    data-content-area='true'
                    data-test-id={slideVisible ? TestIds.ACTIVE_IMAGE : undefined}
                />
            </div>
        </SlideInner>
    );
};
