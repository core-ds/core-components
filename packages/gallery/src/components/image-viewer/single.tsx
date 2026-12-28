import React, { type FC, useContext } from 'react';
import cn from 'classnames';

import { GalleryContext } from '../../context';
import { isVideo } from '../../utils';

import { useHandleImageViewer } from './hooks';
import { Slide } from './slide';

import styles from './index.module.css';

export const Single: FC = () => {
    const { fullScreen, currentSlideIndex, getCurrentImage, getCurrentImageMeta, hideNavigation } =
        useContext(GalleryContext);

    const { handleWrapperClick, isMobile } = useHandleImageViewer();

    const currentImage = getCurrentImage();
    const currentImageMeta = getCurrentImageMeta();

    if (!currentImage) return null;

    return (
        /* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */
        <div
            className={cn(styles.component, { [styles.hiddenNavigation]: hideNavigation })}
            onClick={handleWrapperClick}
        >
            {fullScreen && !isVideo(currentImage?.src) ? (
                <div className={styles.fullScreenFrame}>
                    <Slide
                        isActive={true}
                        image={currentImage}
                        meta={currentImageMeta}
                        index={currentSlideIndex}
                        slideVisible={false}
                        fullScreen={true}
                    />
                </div>
            ) : (
                <div
                    className={cn(styles.singleSlideContainer, {
                        [styles.mobile]: isMobile,
                        [styles.mobileVideo]: isMobile && isVideo(currentImage?.src),
                        [styles.hiddenNavigation]: hideNavigation,
                    })}
                >
                    <Slide
                        isActive={true}
                        image={currentImage}
                        meta={currentImageMeta}
                        index={currentSlideIndex}
                        slideVisible={true}
                    />
                </div>
            )}
        </div>
    );
};
