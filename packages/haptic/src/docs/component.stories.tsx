import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { boolean, select, text } from '@storybook/addon-knobs';
import { defaultPatterns } from 'web-haptics';

import { HapticButtonMobile, HapticCheckbox, HapticSwitch } from '@alfalab/core-components-haptic';

import { TravelBannerExample } from './travel-banner-example';

const meta = {
    title: 'Components/Haptic',
    id: 'Haptic',
    component: HapticButtonMobile,
} satisfies Meta<typeof HapticButtonMobile>;

const patternNames = Object.keys(defaultPatterns) as Array<keyof typeof defaultPatterns>;

function hapticSettings() {
    const pattern = select('haptic pattern', [undefined, ...patternNames], undefined);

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
    name: 'Кнопки и ссылки со своим оформлением',
    render: () => <TravelBannerExample />,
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
                label={text('label', 'Использовать баллы')}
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
                label={text('label', 'Показывать баланс')}
            />
        );
    },
};

export default meta;
