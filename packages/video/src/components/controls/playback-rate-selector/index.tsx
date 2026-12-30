import React from 'react';
import cn from 'classnames';
import { useSelect } from 'downshift';

import { IconButton } from '@alfalab/core-components-icon-button';
import { Text } from '@alfalab/core-components-typography';
import { NORMAL_PLAYBACK_RATE, PLAYBACK_RATES } from '@alfalab/core-components-video/constants';
import { VideoPlaybackRate05Icon } from '@alfalab/core-components-video/icons/video_playback_rate05_icon';
import { VideoPlaybackRate15Icon } from '@alfalab/core-components-video/icons/video_playback_rate15_icon';
import { VideoPlaybackRate1Icon } from '@alfalab/core-components-video/icons/video-playback-rate-1-icon';
import { VideoPlaybackRate2Icon } from '@alfalab/core-components-video/icons/video-playback-rate-2-icon';
import { VideoPlaybackRate08Icon } from '@alfalab/core-components-video/icons/video-playback-rate-08-icon';
import { VideoPlaybackRate12Icon } from '@alfalab/core-components-video/icons/video-playback-rate-12-icon';
import { type PlaybackRate } from '@alfalab/core-components-video/types';
import { CheckmarkCompactMIcon } from '@alfalab/icons-glyph/CheckmarkCompactMIcon';

import styles from '../option-list/index.module.css';

const PLAYBACK_RATE_ICONS: Record<PlaybackRate, React.FC<React.SVGProps<SVGSVGElement>>> = {
    0.5: VideoPlaybackRate05Icon,
    0.8: VideoPlaybackRate08Icon,
    1: VideoPlaybackRate1Icon,
    1.2: VideoPlaybackRate12Icon,
    1.5: VideoPlaybackRate15Icon,
    2: VideoPlaybackRate2Icon,
};

const rates = [...PLAYBACK_RATES];
const label = 'Скорость воспроизведения';
const getRateLabel = (rate: PlaybackRate) =>
    rate === NORMAL_PLAYBACK_RATE ? 'Обычная' : `${rate}x`;

export interface PlaybackRateProps {
    playbackRate: PlaybackRate;
    onPlaybackRateChange: (rate: PlaybackRate) => void;
}

interface PlaybackRateSelectorProps extends PlaybackRateProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    className: string;
}

export const PlaybackRateSelector = ({
    playbackRate,
    onPlaybackRateChange,
    open,
    onOpenChange,
    className,
}: PlaybackRateSelectorProps) => {
    const { getToggleButtonProps, getMenuProps, getItemProps, highlightedIndex } =
        useSelect<PlaybackRate>({
            items: rates,
            selectedItem: playbackRate,
            isOpen: open,
            itemToString: (rate) => (rate == null ? '' : getRateLabel(rate)),
            onIsOpenChange: ({ isOpen }) => onOpenChange(Boolean(isOpen)),
            onSelectedItemChange: ({ selectedItem }) => {
                if (selectedItem != null) onPlaybackRateChange(selectedItem);
            },
            stateReducer: (state, { type, changes }) => {
                if (type === useSelect.stateChangeTypes.ToggleButtonBlur) {
                    return { ...changes, selectedItem: state.selectedItem };
                }

                return changes;
            },
        });

    const toggleButtonProps = getToggleButtonProps({
        'aria-label': label,
        onKeyDown: (event) => {
            if (event.key.startsWith('Arrow')) event.stopPropagation();
        },
    });

    return (
        <React.Fragment>
            <IconButton {...toggleButtonProps} size={40} icon={PLAYBACK_RATE_ICONS[playbackRate]} />
            <div
                {...getMenuProps({ 'aria-label': label })}
                className={cn(className, styles.list)}
                hidden={!open}
            >
                {open &&
                    rates.map((rate, index) => (
                        <div
                            key={rate}
                            {...getItemProps({ item: rate, index })}
                            className={cn(styles.option, styles.content, {
                                [styles.highlighted]: highlightedIndex === index,
                            })}
                        >
                            <Text
                                className={styles.label}
                                view='component-primary'
                                color='primary-inverted'
                            >
                                {getRateLabel(rate)}
                            </Text>
                            {rate === playbackRate && <CheckmarkCompactMIcon aria-hidden={true} />}
                        </div>
                    ))}
            </div>
        </React.Fragment>
    );
};
