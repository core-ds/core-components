import React from 'react';
import type HLS from 'hls.js';

import { OptionList } from '@alfalab/core-components-video/components/controls/option-list';
import { SettingRow } from '@alfalab/core-components-video/components/controls/option-list/setting-row';
import { type PlaybackRateProps } from '@alfalab/core-components-video/components/controls/playback-rate-selector';
import { AUTO_QUALITY_LEVEL, PLAYBACK_RATES } from '@alfalab/core-components-video/constants';
import { SettingsLineMIcon } from '@alfalab/icons-glyph/SettingsLineMIcon';
import { SpeedMIcon } from '@alfalab/icons-glyph/SpeedMIcon';

export interface VideoSettingsProps extends PlaybackRateProps {
    levels: HLS['levels'];
    selectedLevel: number;
    onQualityChange: (index: number) => void;
}

const getQualityLabel = (levels: HLS['levels'], selectedLevel: number) => {
    const index = levels.length === 1 ? 0 : selectedLevel;
    const level = levels[index];

    if (!level) return 'Авто';

    return level.height ? `${level.height}p` : level.name || `№ ${index + 1}`;
};

/** TODO: не скрывать контролы по таймеру, если открыто меню настроек */

export const VideoSettings = ({
    playbackRate,
    onPlaybackRateChange,
    levels,
    selectedLevel,
    onQualityChange,
}: VideoSettingsProps) => {
    const playbackRateIndex = PLAYBACK_RATES.indexOf(playbackRate);
    const isQualityDisabled = levels.length < 2;

    const getRateChangeHandler = (step: -1 | 1) => {
        const rate = PLAYBACK_RATES[playbackRateIndex + step];

        return rate === undefined ? undefined : () => onPlaybackRateChange(rate);
    };

    const getQualityChangeHandler = (step: -1 | 1) => {
        const level = selectedLevel + step;

        if (isQualityDisabled || level < AUTO_QUALITY_LEVEL || level >= levels.length) {
            return undefined;
        }

        return () => onQualityChange(level);
    };

    return (
        <OptionList aria-label='Настройки видео'>
            <SettingRow
                label='Скорость'
                leftAddon={<SpeedMIcon />}
                value={`${playbackRate}x`}
                onPrevious={getRateChangeHandler(-1)}
                onNext={getRateChangeHandler(1)}
            />
            <SettingRow
                label='Качество'
                leftAddon={<SettingsLineMIcon />}
                value={getQualityLabel(levels, selectedLevel)}
                onPrevious={getQualityChangeHandler(-1)}
                onNext={getQualityChangeHandler(1)}
            />
        </OptionList>
    );
};
