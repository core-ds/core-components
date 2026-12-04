import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { object, boolean, select, text } from '@storybook/addon-knobs';
import { Video } from '@alfalab/core-components-video';

const meta: Meta<typeof Video> = {
    title: 'Components/Video',
    component: Video,
    id: 'UniversalModal',
};

type Story = StoryObj<typeof Video>;

export const video: Story = {
    name: 'Video',
    render: () => {
        return (
            <div style={{ height: '70%', width: '70%' }}>
                <Video src='https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8' />
            </div>
        );
    },
};

export default meta;
