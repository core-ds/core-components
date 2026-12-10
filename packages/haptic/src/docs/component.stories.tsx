import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { boolean, select, text } from '@storybook/addon-knobs';
import { defaultPatterns } from 'web-haptics';

import { HapticButtonMobile, HapticCheckbox, HapticSwitch } from '@alfalab/core-components-haptic';
import { isIOS } from '@alfalab/core-components-shared';
import { Typography } from '@alfalab/core-components-typography';

import styles from './examples.module.css';

const meta = {
    title: 'Components/Haptic',
    id: 'Haptic',
    component: HapticButtonMobile,
    excludeStories: ['PatternButtons', 'TravelBannerExample'],
} satisfies Meta<typeof HapticButtonMobile>;

const patternNames = Object.keys(defaultPatterns) as Array<keyof typeof defaultPatterns>;

function hapticSettings() {
    const pattern = select('haptic pattern', [undefined, ...patternNames], undefined);

    return { disabled: boolean('disable haptic', false), pattern: pattern || undefined };
}

const groups = {
    Длительность: [
        { pattern: undefined, label: 'По умолчанию' },
        { pattern: 'buzz', label: 'Длинный (1 с)' },
    ],
    Ритм: [
        { pattern: 'warning', label: 'Два импульса' },
        { pattern: 'error', label: 'Три импульса' },
    ],
} as const;

export function PatternButtons() {
    const [lastPressed, setLastPressed] = useState<string>();

    if (isIOS()) {
        return (
            <div className='sb-unstyled'>
                <HapticButtonMobile view='primary'>Попробовать отклик</HapticButtonMobile>
            </div>
        );
    }

    return (
        <div className='sb-unstyled'>
            <p className={styles.intro}>
                Коротко нажмите «По умолчанию», чтобы почувствовать стандартный отклик (medium).
                Такой же отклик у баннера, свитча и чекбокса ниже. Перед следующим нажатием
                дождитесь конца вибрации. В беззвучном режиме отклик может быть отключён.
            </p>
            <div className={styles.groups}>
                {Object.entries(groups).map(([group, examples]) => (
                    <fieldset key={group} className={styles.group}>
                        <legend className={styles.legend}>{group}</legend>
                        <div className={styles.patterns}>
                            {examples.map(({ pattern, label }) => (
                                <HapticButtonMobile
                                    key={label}
                                    size={40}
                                    view={lastPressed === label ? 'primary' : 'secondary'}
                                    haptic={{ pattern }}
                                    onClick={() => setLastPressed(label)}
                                >
                                    {label}
                                </HapticButtonMobile>
                            ))}
                        </div>
                    </fieldset>
                ))}
            </div>
        </div>
    );
}

export function TravelBannerExample() {
    return (
        <HapticButtonMobile
            view='text'
            className={styles.banner}
            labelClassName={styles.bannerContent}
        >
            <Typography.Text view='component-primary' weight='medium' color='primary'>
                Альфа‑Тревел
            </Typography.Text>
            <Typography.Text view='component-secondary' color='secondary'>
                Кэшбэк до&nbsp;20%
            </Typography.Text>
        </HapticButtonMobile>
    );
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
