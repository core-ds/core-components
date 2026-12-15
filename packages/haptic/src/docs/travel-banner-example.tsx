import React from 'react';

import { HapticButtonMobile } from '@alfalab/core-components-haptic';
import { Typography } from '@alfalab/core-components-typography';

import styles from './examples.module.css';

export function TravelBannerExample() {
    return (
        <HapticButtonMobile
            view='text'
            className={styles.banner}
            labelClassName={styles.bannerContent}
        >
            <Typography.Text view='component-primary' weight='medium' color='primary'>
                Альфа‑Тревел
            </Typography.Text>
            <Typography.Text view='component-secondary' color='secondary'>
                Кэшбэк до&nbsp;20%
            </Typography.Text>
        </HapticButtonMobile>
    );
}
