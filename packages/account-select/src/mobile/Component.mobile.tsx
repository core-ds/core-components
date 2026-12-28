import React, { forwardRef } from 'react';

import { SelectMobile } from '@alfalab/core-components-select/mobile';

import { CustomField } from '../components/custom-field';
import { AccountSelectContextProvider, ErrorContext } from '../context';
import { useAccountSelectProps } from '../options';
import { type AccountSelectProps } from '../types';

export const AccountSelectMobile = forwardRef<HTMLDivElement, AccountSelectProps>(
    ({ options, cardAddingProps, onChange, error, size = 72, block = true, ...restProps }, ref) => {
        const { errorContext, selectProps } = useAccountSelectProps(
            { options, cardAddingProps, onChange, error },
            'mobile',
        );

        return (
            <AccountSelectContextProvider>
                <ErrorContext.Provider value={errorContext}>
                    <SelectMobile
                        {...restProps}
                        {...selectProps}
                        block={block}
                        ref={ref}
                        size={size}
                        Field={CustomField}
                        isBottomSheet={true}
                    />
                </ErrorContext.Provider>
            </AccountSelectContextProvider>
        );
    },
);
