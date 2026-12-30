import React from 'react';

import { Typography } from '@alfalab/core-components-typography';
import { formatVideoTime } from '@alfalab/core-components-video/utils';

interface VideoTimeProgressProps {
    value: number;
    className?: string;
}

export const VideoTime = (props: VideoTimeProgressProps) => (
    <Typography.Text
        view='primary-small'
        color='static-primary-light'
        monospaceNumbers={true}
        className={props.className}
    >
        {formatVideoTime(props.value)}
    </Typography.Text>
);
