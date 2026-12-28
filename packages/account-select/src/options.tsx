import React, { useMemo, useState } from 'react';

import { Amount } from '@alfalab/core-components-amount';
import { GenericWrapper } from '@alfalab/core-components-generic-wrapper';
import { ProductCover } from '@alfalab/core-components-product-cover';
import { type SingleProps } from '@alfalab/core-components-product-cover/typings';
import {
    type BaseSelectChangePayload,
    type OptionShape,
} from '@alfalab/core-components-select/shared';
import { Typography } from '@alfalab/core-components-typography';
import { PlusMIcon } from '@alfalab/icons-glyph/PlusMIcon';

import { ADD_CARD_KEY } from './constants';
import { type AccountSelectOption, type AccountSelectProps } from './types';

const coverBorderColor = 'var(--color-light-neutral-translucent-300)';

export const renderAccountOption = (
    { type, text, amount }: AccountSelectOption,
    coverSize: SingleProps['size'],
    inDesktopList = false,
) => (
    <GenericWrapper
        alignItems='center'
        gap={16}
        padding={inDesktopList ? { top: 12, bottom: 12 } : undefined}
    >
        {type === 'card' && (
            <GenericWrapper>
                <ProductCover.Single borderColor={coverBorderColor} size={coverSize} />
            </GenericWrapper>
        )}
        <GenericWrapper column={true} grow={true}>
            <Typography.Text rowLimit={1} color='secondary' view='primary-small'>
                {text}
            </Typography.Text>
            <Amount
                value={amount}
                minority={100}
                currency='RUR'
                bold='major'
                transparentMinor={true}
            />
        </GenericWrapper>
    </GenericWrapper>
);

export const useAccountSelectProps = (
    {
        options,
        cardAddingProps,
        error,
        onChange,
    }: Pick<AccountSelectProps, 'options' | 'cardAddingProps' | 'error' | 'onChange'>,
    view: 'desktop' | 'mobile',
) => {
    const [validationError, setError] = useState<string | null>(null);
    const errorContext = useMemo(() => ({ error: validationError, setError }), [validationError]);
    const canAddCard = cardAddingProps !== undefined;
    const { text: addCardText = 'Новая карта', ...fieldCardAddingProps } = cardAddingProps ?? {};

    const selectOptions = useMemo(() => {
        const desktop = view === 'desktop';
        const coverSize = desktop ? 48 : 40;
        const items: OptionShape[] = options.map((option) => ({
            key: option.id,
            disabled: option.disabled,
            content: renderAccountOption(option, coverSize, desktop),
        }));

        if (canAddCard) {
            items.unshift({
                key: ADD_CARD_KEY,
                content: (
                    <GenericWrapper
                        alignItems='center'
                        gap={16}
                        padding={desktop ? { top: 12, bottom: 12 } : undefined}
                    >
                        <GenericWrapper>
                            <ProductCover.Single
                                borderColor={coverBorderColor}
                                iconColor='var(--color-light-neutral-700)'
                                backgroundColor='var(--color-light-neutral-200)'
                                size={coverSize}
                                icon={PlusMIcon}
                            />
                        </GenericWrapper>
                        <GenericWrapper column={true} grow={true}>
                            <Typography.Text view='component-primary'>
                                {addCardText}
                            </Typography.Text>
                        </GenericWrapper>
                    </GenericWrapper>
                ),
            });
        }

        return items;
    }, [options, view, canAddCard, addCardText]);

    return {
        errorContext,
        selectProps: {
            error: error || validationError,
            options: selectOptions,
            fieldProps: {
                accountOptions: options,
                cardAddingProps: canAddCard ? fieldCardAddingProps : undefined,
                view,
            },
            onChange: ({ selected, name }: BaseSelectChangePayload) => {
                setError(null);
                onChange?.({ selected: selected?.key ?? null, name });
            },
        },
    };
};
