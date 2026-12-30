import React from 'react';
import cn from 'classnames';

import { Typography } from '@alfalab/core-components-typography';
import { type SkipDirection, type SkipSeconds } from '@alfalab/core-components-video/types';
import { ArrowRightTriangleSIcon } from '@alfalab/icons-glyph/ArrowRightTriangleSIcon';

import styles from './index.module.css';

interface RewindIndicatorProps {
    direction: SkipDirection;
    seconds: SkipSeconds;
    className?: string;
}

export const RewindIndicator = (props: RewindIndicatorProps) => {
    const { direction, seconds, className } = props;

    return (
        <div className={cn(styles.rewindIndicator, styles[direction], className)}>
            <Typography.Text
                view='primary-small'
                color='static-primary-light'
            >{`${seconds} сек`}</Typography.Text>
            <div className={styles.narrowGroup}>
                <ArrowRightTriangleSIcon />
                <ArrowRightTriangleSIcon />
                <ArrowRightTriangleSIcon />
            </div>
        </div>
    );
};
