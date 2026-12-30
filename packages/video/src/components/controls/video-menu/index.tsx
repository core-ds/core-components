import React, { useCallback, useMemo, useRef, useState } from 'react';
import cn from 'classnames';

import { IconButton } from '@alfalab/core-components-icon-button';
import { PlaybackRateSelector } from '@alfalab/core-components-video/components/controls/playback-rate-selector';
import {
    VideoSettings,
    type VideoSettingsProps,
} from '@alfalab/core-components-video/components/controls/settings';
import { useClickOutside } from '@alfalab/hooks';
import { SettingsLineMIcon } from '@alfalab/icons-glyph/SettingsLineMIcon';

import styles from './index.module.css';

type Menu = 'speed' | 'settings';

export const VideoMenu = (settings: VideoSettingsProps) => {
    const menuRef = useRef<HTMLDivElement>(null);
    const settingsButtonRef = useRef<HTMLButtonElement>(null);
    const menuButtonsRef = useRef<HTMLDivElement>(null);

    const [activeMenu, setActiveMenu] = useState<Menu | null>(null);

    const menuRefs = useMemo(() => [menuRef, menuButtonsRef], []);

    const handleMenuClose = useCallback(() => setActiveMenu(null), []);

    const handleSpeedOpenChange = (open: boolean) => {
        setActiveMenu((current) => {
            if (open) return 'speed';

            return current === 'speed' ? null : current;
        });
    };

    const handleSettingsToggle = () => {
        setActiveMenu((current) => (current === 'settings' ? null : 'settings'));
    };

    const handleSettingsKeyDown = (event: React.KeyboardEvent) => {
        if (event.key !== 'Escape' || activeMenu !== 'settings') return;

        event.preventDefault();
        event.stopPropagation();
        handleMenuClose();
        settingsButtonRef.current?.focus();
    };

    useClickOutside(menuRefs, handleMenuClose);

    return (
        <React.Fragment>
            <div ref={menuButtonsRef} className={styles.menuButtons}>
                <PlaybackRateSelector
                    playbackRate={settings.playbackRate}
                    onPlaybackRateChange={settings.onPlaybackRateChange}
                    open={activeMenu === 'speed'}
                    onOpenChange={handleSpeedOpenChange}
                    className={styles.options}
                />
                <IconButton
                    ref={settingsButtonRef}
                    size={40}
                    aria-label='Настройки видео'
                    aria-expanded={activeMenu === 'settings'}
                    icon={SettingsLineMIcon}
                    onClick={handleSettingsToggle}
                    onKeyDown={handleSettingsKeyDown}
                />
            </div>

            {activeMenu === 'settings' && (
                <div
                    ref={menuRef}
                    className={cn(styles.options, styles.settings)}
                    onKeyDownCapture={handleSettingsKeyDown}
                >
                    <VideoSettings {...settings} />
                </div>
            )}
        </React.Fragment>
    );
};
