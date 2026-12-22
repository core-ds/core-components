import React from 'react';

import { OptionList } from '@alfalab/core-components-video/components/controls/option-list';
import { RadioOption } from '@alfalab/core-components-video/components/controls/option-list/radio-option';
import { PLAYBACK_RATES } from '@alfalab/core-components-video/constants';
import { type PlaybackRate } from '@alfalab/core-components-video/types';
import { useId } from '@alfalab/hooks';

export interface PlaybackRateSelectorProps {
    playbackRate: PlaybackRate;
    onPlaybackRateChange: (rate: PlaybackRate) => void;
}

export const PlaybackRateSelector = ({
    playbackRate,
    onPlaybackRateChange,
}: PlaybackRateSelectorProps) => {
    const groupName = useId();

    return (
        <OptionList aria-label='Скорость воспроизведения'>
            {PLAYBACK_RATES.map((rate) => (
                <RadioOption
                    key={rate}
                    name={groupName}
                    value={rate}
                    label={rate === 1 ? 'Обычная' : `${rate}x`}
                    checked={rate === playbackRate}
                    onChange={() => onPlaybackRateChange(rate)}
                />
            ))}
        </OptionList>
    );
};
