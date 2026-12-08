import React, { useEffect, useState } from 'react';
import { boolean, select, text } from '@storybook/addon-knobs';
import { type Meta, type StoryObj } from '@storybook/react';
import cn from 'classnames';

import { Spoiler } from '@alfalab/core-components-spoiler';
import { Switch } from '@alfalab/core-components-switch';
import { Typography } from '@alfalab/core-components-typography';

import styles from './demo.module.css';

const meta: Meta<typeof Spoiler> = {
    title: 'Components/Spoiler',
    component: Spoiler,
    id: 'Spoiler',
    parameters: { layout: 'fullscreen' },
    decorators: [
        (Story) => (
            <div className={styles.story}>
                <Story />
            </div>
        ),
    ],
};

type Story = StoryObj<typeof Spoiler>;

const AMOUNT_VALUES = ['−4 940 ₽', '−5 186 ₽'];
const EXPAND_ON_HOVER_LABEL = 'Расширять облако при наведении';
const REPEL_PARTICLES_LABEL = 'Отталкивать частицы от курсора';

const AmountExample = ({
    expandOnHover,
    repelParticlesOnHover,
}: {
    expandOnHover: boolean;
    repelParticlesOnHover: boolean;
}) => {
    const [hide, setHide] = useState(false);
    const [valueIndex, setValueIndex] = useState(0);
    const amount = AMOUNT_VALUES[valueIndex];
    const toggleMask = () => setHide((current) => !current);

    useEffect(() => {
        if (!hide) return undefined;

        const timer = window.setTimeout(() => {
            setValueIndex((current) => (current + 1) % AMOUNT_VALUES.length);
        }, 500);

        return () => window.clearTimeout(timer);
    }, [hide]);

    return (
        <div className={styles.demo}>
            <Typography.Title tag='div' view='medium' font='system' className={styles.amount}>
                <button
                    type='button'
                    className={styles.amountButton}
                    aria-expanded={!hide}
                    aria-label={hide ? 'Показать сумму' : `Скрыть сумму ${amount}`}
                    onClick={toggleMask}
                >
                    <Spoiler
                        in={hide}
                        expandOnHover={expandOnHover}
                        repelParticlesOnHover={repelParticlesOnHover}
                    >
                        {amount}
                    </Spoiler>
                </button>
            </Typography.Title>
            <Switch checked={hide} label='Скрыть содержимое' onChange={toggleMask} />
        </div>
    );
};

export const spoiler: Story = {
    name: 'Spoiler',
    render: () => {
        const colors = select('colors', ['default', 'inverted'], 'default');

        return (
            <div className={cn(styles.imageFrame, { [styles.inverted]: colors === 'inverted' })}>
                <Spoiler
                    mode='element'
                    in={boolean('in', true)}
                    expandOnHover={boolean(EXPAND_ON_HOVER_LABEL, true)}
                    repelParticlesOnHover={boolean(REPEL_PARTICLES_LABEL, true)}
                    colors={colors}
                    className={cn(styles.rounded, text('className', ''))}
                    dataTestId={text('dataTestId', '')}
                >
                    <img
                        src='./images/gorgeous-garden.png'
                        alt='Пейзаж'
                        width={150}
                        height={150}
                        className={styles.image}
                    />
                </Spoiler>
            </div>
        );
    },
};

export const spoilerText: Story = {
    name: 'SpoilerText',
    render: () => (
        <AmountExample
            expandOnHover={boolean(EXPAND_ON_HOVER_LABEL, true)}
            repelParticlesOnHover={boolean(REPEL_PARTICLES_LABEL, true)}
        />
    ),
};

export default meta;
