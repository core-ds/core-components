import React, { useCallback, useMemo, useRef, useState } from 'react';
import cn from 'classnames';

import { IconButton } from '@alfalab/core-components-icon-button';
import { PlaybackRateSelector } from '@alfalab/core-components-video/components/controls/playback-rate-selector';
import {
    VideoSettings,
    type VideoSettingsProps,
} from '@alfalab/core-components-video/components/controls/settings';
import { VideoPlaybackRate05Icon } from '@alfalab/core-components-video/icons/video_playback_rate05_icon';
import { VideoPlaybackRate15Icon } from '@alfalab/core-components-video/icons/video_playback_rate15_icon';
import { VideoPlaybackRate1Icon } from '@alfalab/core-components-video/icons/video-playback-rate-1-icon';
import { VideoPlaybackRate2Icon } from '@alfalab/core-components-video/icons/video-playback-rate-2-icon';
import { VideoPlaybackRate08Icon } from '@alfalab/core-components-video/icons/video-playback-rate-08-icon';
import { VideoPlaybackRate12Icon } from '@alfalab/core-components-video/icons/video-playback-rate-12-icon';
import { type PlaybackRate } from '@alfalab/core-components-video/types';
import { useClickOutside } from '@alfalab/hooks';
import { SettingsLineMIcon } from '@alfalab/icons-glyph/SettingsLineMIcon';

import styles from './index.module.css';

type Menu = 'speed' | 'settings';

const PLAYBACK_RATE_ICONS: Record<PlaybackRate, React.FC<React.SVGProps<SVGSVGElement>>> = {
    0.5: VideoPlaybackRate05Icon,
    0.8: VideoPlaybackRate08Icon,
    1: VideoPlaybackRate1Icon,
    1.2: VideoPlaybackRate12Icon,
    1.5: VideoPlaybackRate15Icon,
    2: VideoPlaybackRate2Icon,
};

export const VideoMenu = (settings: VideoSettingsProps) => {
    const menuRef = useRef<HTMLDivElement>(null);
    const menuButtonsRef = useRef<HTMLDivElement>(null);

    const [activeMenu, setActiveMenu] = useState<Menu | null>(null);

    const menuRefs = useMemo(() => [menuRef, menuButtonsRef], []);

    const handleMenuClose = useCallback(() => setActiveMenu(null), []);

    const handleMenuToggle = (menu: Menu) => {
        setActiveMenu((current) => (current === menu ? null : menu));
    };

    useClickOutside(menuRefs, handleMenuClose);

    return (
        <React.Fragment>
            <div ref={menuButtonsRef} className={styles.menuButtons}>
                <IconButton
                    size={40}
                    aria-label='Скорость воспроизведения'
                    aria-expanded={activeMenu === 'speed'}
                    icon={PLAYBACK_RATE_ICONS[settings.playbackRate]}
                    onClick={() => handleMenuToggle('speed')}
                />
                <IconButton
                    size={40}
                    aria-label='Настройки видео'
                    aria-expanded={activeMenu === 'settings'}
                    icon={SettingsLineMIcon}
                    onClick={() => handleMenuToggle('settings')}
                />
            </div>

            {activeMenu && (
                <div
                    ref={menuRef}
                    className={cn(styles.options, activeMenu === 'settings' && styles.settings)}
                >
                    {activeMenu === 'speed' ? (
                        <PlaybackRateSelector
                            playbackRate={settings.playbackRate}
                            onPlaybackRateChange={settings.onPlaybackRateChange}
                        />
                    ) : (
                        <VideoSettings {...settings} />
                    )}
                </div>
            )}
        </React.Fragment>
    );
};
