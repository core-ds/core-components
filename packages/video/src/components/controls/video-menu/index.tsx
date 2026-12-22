import React, { useCallback, useMemo, useRef, useState } from 'react';
import cn from 'classnames';

import { IconButton } from '@alfalab/core-components-icon-button';
import { PlaybackRateSelector } from '@alfalab/core-components-video/components/controls/playback-rate-selector';
import {
    VideoSettings,
    type VideoSettingsProps,
} from '@alfalab/core-components-video/components/controls/settings';
import { useClickOutside } from '@alfalab/hooks';
import { DotsHorizontalMIcon } from '@alfalab/icons-glyph/DotsHorizontalMIcon';
import { SettingsLineMIcon } from '@alfalab/icons-glyph/SettingsLineMIcon';

import styles from './index.module.css';

type Menu = 'speed' | 'settings';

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
                    size={24}
                    type='button'
                    aria-label='Скорость воспроизведения'
                    aria-expanded={activeMenu === 'speed'}
                    icon={DotsHorizontalMIcon}
                    onClick={() => handleMenuToggle('speed')}
                />
                <IconButton
                    size={24}
                    type='button'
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
