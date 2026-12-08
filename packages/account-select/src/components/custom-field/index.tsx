import React, { useEffect, useMemo } from 'react';
import cn from 'classnames';

import { FormControlDesktop } from '@alfalab/core-components-form-control/desktop';
import { FormControlMobile } from '@alfalab/core-components-form-control/mobile';
import { ProductCover } from '@alfalab/core-components-product-cover';
import { Field, type FieldProps } from '@alfalab/core-components-select/shared';

import { ADD_CARD_KEY, CARD_NUMBER_LENGTH, PRODUCT_COVER_SIZE_MAPPER } from '../../constants';
import { useAccountSelect, useError } from '../../context';
import { renderAccountOption } from '../../options';
import { type AccountSelectOption, type CardAddingProps } from '../../types';
import { MultiStepCardInput } from '../multi-step-card-input';

import styles from './index.module.css';

interface CustomFieldProps extends FieldProps {
    accountOptions?: AccountSelectOption[];
    cardAddingProps?: Omit<CardAddingProps, 'text'>;
    view?: 'desktop' | 'mobile';
}

export const CustomField = ({
    innerProps,
    selected,
    accountOptions = [],
    cardAddingProps,
    view = 'desktop',
    placeholder,
    size,
    toggleMenu,
    open,
    rightAddonsProps,
    disabled,
    ...restProps
}: CustomFieldProps) => {
    const { cardNumber, resetCardData } = useAccountSelect();
    const { setError } = useError();
    const isAddCardSelected = selected?.key === ADD_CARD_KEY;
    const { cardImage, ...cardInputProps } = cardAddingProps ?? {};
    const selectedAccount = accountOptions.find((option) => option.id === selected?.key);
    const coverSize = PRODUCT_COVER_SIZE_MAPPER[size];

    useEffect(() => {
        if (!isAddCardSelected) {
            resetCardData();
            setError(null);
        }
    }, [isAddCardSelected, resetCardData, setError]);

    const rightAddonsPropsWithToggle = useMemo(
        () => ({
            ...rightAddonsProps,
            onMouseDown: (event: React.MouseEvent<HTMLDivElement>) => {
                event.preventDefault();
                rightAddonsProps?.onMouseDown?.(event);
            },
            onClick: (event: React.MouseEvent<HTMLDivElement>) => {
                if (disabled) return;

                event.stopPropagation();
                toggleMenu();
                rightAddonsProps?.onClick?.(event);
            },
        }),
        [disabled, rightAddonsProps, toggleMenu],
    );

    const innerPropsWithRestrictedOpen = useMemo(() => {
        if (!isAddCardSelected) return innerProps;

        return {
            ...innerProps,
            onClick: undefined,
        };
    }, [innerProps, isAddCardSelected]);

    const fieldRenderer = () => {
        if (isAddCardSelected) {
            return (
                <MultiStepCardInput
                    {...cardInputProps}
                    disabled={disabled}
                    open={open}
                    toggleMenu={toggleMenu}
                />
            );
        }

        return selectedAccount && renderAccountOption(selectedAccount, coverSize);
    };

    const FormControlComponent = view === 'mobile' ? FormControlMobile : FormControlDesktop;

    const getLeftAddon = () => {
        if (isAddCardSelected) {
            return (
                <ProductCover.Single
                    {...cardImage}
                    cardNumber={
                        cardNumber.length >= CARD_NUMBER_LENGTH
                            ? Number(`1${cardNumber.slice(-4)}`)
                            : undefined
                    }
                    size={cardImage?.size ?? coverSize}
                />
            );
        }
        if (
            !selected &&
            (cardAddingProps || accountOptions.some((option) => option.type === 'card'))
        ) {
            return <ProductCover.Single size={coverSize} />;
        }

        return undefined;
    };

    return (
        <Field
            FormControlComponent={FormControlComponent}
            size={size}
            placeholder={placeholder}
            selected={selected}
            disabled={disabled}
            innerProps={innerPropsWithRestrictedOpen}
            leftAddons={getLeftAddon()}
            leftAddonsProps={{ className: cn(styles.leftAddon, styles[`size${size}`]) }}
            toggleMenu={toggleMenu}
            open={open}
            rightAddonsProps={rightAddonsPropsWithToggle}
            {...restProps}
            valueRenderer={fieldRenderer}
        />
    );
};
