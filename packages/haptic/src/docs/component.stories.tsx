import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { boolean, select, text } from '@storybook/addon-knobs';

import { HapticButtonMobile, HapticCheckbox, HapticSwitch } from '@alfalab/core-components-haptic';

const meta = {
    title: 'Components/Haptic',
    id: 'Haptic',
    component: HapticButtonMobile,
} satisfies Meta<typeof HapticButtonMobile>;

function hapticSettings() {
    const pattern = select(
        'haptic pattern',
        [
            undefined,
            'buzz',
            'error',
            'heavy',
            'light',
            'medium',
            'nudge',
            'rigid',
            'selection',
            'soft',
            'success',
            'warning',
        ],
        undefined,
    );

    return { disabled: boolean('disable haptic', false), pattern: pattern || undefined };
}

export const hapticButtonMobile: StoryObj<typeof HapticButtonMobile> = {
    name: 'HapticButtonMobile',
    render: () => (
        <HapticButtonMobile href={text('href', '') || undefined} haptic={hapticSettings()}>
            {text('label', 'Оплатить')}
        </HapticButtonMobile>
    ),
};

export const hapticLink: StoryObj<typeof HapticButtonMobile> = {
    name: 'Кнопка-ссылка',
    render: () => (
        <HapticButtonMobile
            href='https://webkit.org/blog/15054/an-html-switch-control/'
            target='_blank'
            rel='noopener noreferrer'
            haptic={hapticSettings()}
        >
            Как устроен переключатель в Safari
        </HapticButtonMobile>
    ),
};

export const hapticCheckbox: StoryObj<typeof HapticCheckbox> = {
    name: 'HapticCheckbox',
    render: () => {
        const [checked, setChecked] = useState(false);

        return (
            <HapticCheckbox
                haptic={hapticSettings()}
                checked={checked}
                onChange={(_, payload) => setChecked(payload.checked)}
                label={text('label', 'Ознакомился')}
            />
        );
    },
};

export const hapticSwitch: StoryObj<typeof HapticSwitch> = {
    name: 'HapticSwitch',
    render: () => {
        const [checked, setChecked] = useState(false);

        return (
            <HapticSwitch
                haptic={hapticSettings()}
                checked={checked}
                onChange={(_, payload) => setChecked(payload.checked)}
                label={text('label', 'Включить')}
            />
        );
    },
};

export default meta;
