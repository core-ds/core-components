import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { text, select, boolean } from '@storybook/addon-knobs';

import { HapticButtonMobile, HapticCheckbox, HapticSwitch } from '@alfalab/core-components-haptic';

const meta = {
    title: 'Components/Haptic',
    id: 'Haptic',
} satisfies Meta;

export const hapticButtonMobile: StoryObj<typeof HapticButtonMobile> = {
    name: 'HapticButtonMobile',
    render: () => {
        const pattern =
            select(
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
            ) || undefined;

        const href = text('href', '') || undefined;

        return (
            <HapticButtonMobile
                href={href}
                haptic={{
                    disabled: boolean('disable haptic', false),
                    pattern,
                }}
            >
                {text('label', 'Оплатить')}
            </HapticButtonMobile>
        );
    },
};

export const hapticCheckbox: StoryObj<typeof HapticCheckbox> = {
    name: 'HapticCheckbox',
    render: () => {
        const pattern =
            select(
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
            ) || undefined;

        const [checked, setChecked] = useState(false);

        return (
            <HapticCheckbox
                haptic={{
                    disabled: boolean('disable haptic', false),
                    pattern,
                }}
                checked={checked}
                onChange={(_, payload) => {
                    setChecked(payload.checked);
                }}
                label={text('label', 'Ознакомился')}
            />
        );
    },
};

export const hapticSwitch: StoryObj<typeof HapticSwitch> = {
    name: 'HapticSwitch',
    render: () => {
        const pattern =
            select(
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
            ) || undefined;

        const [checked, setChecked] = useState(false);

        return (
            <HapticSwitch
                haptic={{
                    disabled: boolean('disable haptic', false),
                    pattern,
                }}
                checked={checked}
                onChange={(_, payload) => {
                    setChecked(payload.checked);
                }}
                label={text('label', 'Включить')}
            />
        );
    },
};

export default meta;
