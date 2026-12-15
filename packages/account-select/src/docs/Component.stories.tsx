import React, { useState } from 'react';
import { boolean, select, text } from '@storybook/addon-knobs';
import { type Meta, type StoryObj } from '@storybook/react';

import { AccountSelectDesktop } from '../desktop';
import { AccountSelectMobile } from '../mobile';
import { type AccountSelectOption, type CardData } from '../types';

const baseCard = {
    baseUrl: process.env.CORE_COMPONENTS_CARD_IMAGE_BASE_URL,
    layers: 'BACKGROUND,LOGO,PAYMENT_SYSTEM',
    cardId: 'RM',
};

const meta: Meta<typeof AccountSelectDesktop> = {
    title: 'Components/AccountSelect',
    component: AccountSelectDesktop,
    id: 'AccountSelect',
};

type Story = StoryObj<typeof AccountSelectDesktop>;

const options: AccountSelectOption[] = [
    { type: 'card', text: 'Карта с преимуществами', amount: 100000099, id: '1' },
    { type: 'card', text: 'Карта с кредитным лимитом', amount: 999999, id: '2' },
    { type: 'card', text: 'Карта с вашим дизайном', amount: 0, id: '3' },
];

const AccountSelectStory = ({ mobile = false }: { mobile?: boolean }) => {
    const [cardImage, setCardImage] = useState<typeof baseCard>();
    const Component = mobile ? AccountSelectMobile : AccountSelectDesktop;

    return (
        <div style={{ width: mobile ? '100%' : 456 }}>
            <Component
                dataTestId='account-select'
                size={select('size', [40, 48, 56, 64, 72], 56)}
                placeholder={text('placeholder', 'Элемент')}
                options={options}
                cardAddingProps={{
                    onInput: ({ number }: CardData) =>
                        setCardImage(number.startsWith('123456') ? baseCard : undefined),
                    needCVC: boolean('needCVC', true),
                    needExpiryDate: boolean('needExpiryDate', true),
                    expiryAsDate: boolean('expiryAsDate', true),
                    cardImage,
                }}
            />
        </div>
    );
};

export const account_select_desktop: Story = {
    name: 'AccountSelectDesktop',
    render: () => <AccountSelectStory />,
};

export const account_select_mobile: Story = {
    name: 'AccountSelectMobile',
    render: () => <AccountSelectStory mobile={true} />,
};

export default meta;
