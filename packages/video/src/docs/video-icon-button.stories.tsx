import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { VideoIconButton } from '@alfalab/core-components-video/components/controls/video-icon-button';
import { PlayMIcon } from '@alfalab/icons-glyph/PlayMIcon';

const meta: Meta<typeof VideoIconButton> = {
    title: 'Components/Video/VideoIconButton',
    component: VideoIconButton,
    args: {
        icon: PlayMIcon,
        'aria-label': 'Воспроизвести',
    },
};

export const videoIconButton: StoryObj<typeof VideoIconButton> = {
    name: 'VideoIconButton',
    render: (args) => (
        <div
            style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                placeItems: 'center',
                gap: 24,
                padding: 32,
                maxWidth: 480,
                background: 'linear-gradient(120deg, #324768, #977f92)',
                color: 'white',
            }}
        >
            <span>Обычная</span>
            <span>Загрузка</span>
            <span>Недоступна</span>
            {([32, 72] as const).map((size) => (
                <React.Fragment key={size}>
                    <VideoIconButton {...args} size={size} />
                    <VideoIconButton {...args} size={size} loading={true} />
                    <VideoIconButton {...args} size={size} disabled={true} />
                </React.Fragment>
            ))}
        </div>
    ),
};

export default meta;
