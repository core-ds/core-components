import React from 'react';
import { boolean, number, select, text } from '@storybook/addon-knobs';
import { type Meta, type StoryObj } from '@storybook/react';

import { Video, type VideoProps } from '@alfalab/core-components-video';

const skipOptions: Array<NonNullable<VideoProps['skipForward']>> = [5, 10, 15, 20];

const meta: Meta<typeof Video> = {
    title: 'Components/Video',
    component: Video,
    id: 'Video',
};

type Story = StoryObj<typeof Video>;

export const video: Story = {
    name: 'Video',
    render: () => {
        const src = text('src', 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8');
        const title = text('title', 'HLS-видео');
        const preview = text('preview', 'https://picsum.photos/200');
        const autoplay = boolean('autoplay', true);
        const defaultMuted = boolean('defaultMuted', false);
        const loop = boolean('loop', true);
        const orientation = select('orientation', ['horizontal', 'vertical'], 'horizontal');
        const skipBackward = select('skipBackward', skipOptions, 15);
        const skipForward = select('skipForward', skipOptions, 15);
        const startTime = number('startTime', 0, { min: 0, step: 1 });

        return (
            <div style={{ maxWidth: orientation === 'vertical' ? 412 : 800 }}>
                <Video
                    key={`${startTime}-${defaultMuted}-${autoplay}-${preview}`}
                    sourceType='hls'
                    src={src}
                    title={title}
                    preview={preview}
                    autoplay={autoplay}
                    defaultMuted={defaultMuted}
                    loop={loop}
                    orientation={orientation}
                    skipBackward={skipBackward}
                    skipForward={skipForward}
                    startTime={startTime}
                />
            </div>
        );
    },
};

export default meta;
