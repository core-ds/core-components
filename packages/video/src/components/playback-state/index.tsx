import React, { type ReactNode } from 'react';
import cn from 'classnames';

import { Spinner } from '@alfalab/core-components-spinner';
import { PauseMIcon } from '@alfalab/icons-glyph/PauseMIcon';
import { PlayMIcon } from '@alfalab/icons-glyph/PlayMIcon';

import styles from './index.module.css';

type PlaybackStateType = 'playing' | 'paused' | 'loading';

interface PlaybackStateProps {
    className?: string;
    playbackState: PlaybackStateType;
}

const PLAYBACK_STATES_ICON_MAP: Record<PlaybackStateType, ReactNode> = {
    playing: <PlayMIcon width={36} height={36} />,
    paused: <PauseMIcon width={36} height={36} />,
    loading: <Spinner visible={true} preset={48} className={styles.loader} />,
};

export const PlaybackState = ({ playbackState, className }: PlaybackStateProps) => (
    <div className={cn(styles.playbackState, className)}>
        {PLAYBACK_STATES_ICON_MAP[playbackState]}
    </div>
);
