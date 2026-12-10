import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Video } from '@alfalab/core-components-video';

const meta: Meta<typeof Video> = {
    title: 'Components/Video',
    component: Video,
    id: 'Video',
    args: {
        autoplay: true,
        loop: true,
    },
    render: (args) => (
        <div style={{ height: 500, width: '30%' }}>
            <Video {...args} />
        </div>
    ),
};

type Story = StoryObj<typeof Video>;

export const video: Story = {
    name: 'Video',
    args: {
        src: 'https://stream.mux.com/r701jhU7Qt9eUrTTaj8ednmhsDmAAQ402NeNh8i00BUYz8.m3u8',
    },
};

export default meta;
