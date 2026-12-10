import React from 'react';

import { HapticButtonMobile } from '@alfalab/core-components-haptic';

import styles from './examples.module.css';

export function TravelBannerExample() {
    return (
        <div className='sb-unstyled'>
            <HapticButtonMobile view='text' className={styles.bannerButton}>
                <span className={styles.banner}>
                    <span className={styles.bannerTitle}>Альфа‑Тревел</span>
                    <span className={styles.bannerSubtitle}>Кэшбэк до&nbsp;20%</span>
                </span>
            </HapticButtonMobile>
        </div>
    );
}
