import React, { useContext } from 'react';
import cn from 'classnames';

import { Typography } from '@alfalab/core-components-typography';

import { GalleryContext } from '../../context';
import { useCustomSubtitles } from '../../hooks';

import styles from './index.module.css';

export const Subtitles = () => {
    const { view, inverted } = useContext(GalleryContext);
    const { showSub, currentSub } = useCustomSubtitles();
    const isMobile = view === 'mobile';

    if (showSub) {
        return (
            <Typography.Text
                className={cn(styles.subtitles, {
                    [styles.hideSubtitles]: !showSub,
                    [styles.mobile]: isMobile,
                })}
                color={isMobile && inverted ? 'static-primary-dark' : 'static-primary-light'}
            >
                {currentSub}
            </Typography.Text>
        );
    }

    return null;
};
