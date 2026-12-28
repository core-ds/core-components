import React, { forwardRef } from 'react';
import cn from 'classnames';

import { Popover } from '@alfalab/core-components-popover';
import {
    Arrow,
    BaseOption,
    BaseSelect,
    Optgroup,
    OptionsList,
} from '@alfalab/core-components-select/shared';

import { CustomField } from '../components/custom-field';
import { AccountSelectContextProvider, ErrorContext } from '../context';
import { useAccountSelectProps } from '../options';
import { type AccountSelectProps } from '../types';

import styles from './index.module.css';

export const AccountSelectDesktop = forwardRef<HTMLDivElement, AccountSelectProps>(
    ({ options, cardAddingProps, onChange, error, className, size = 72, ...restProps }, ref) => {
        const { errorContext, selectProps } = useAccountSelectProps(
            { options, cardAddingProps, onChange, error },
            'desktop',
        );

        return (
            <AccountSelectContextProvider>
                <ErrorContext.Provider value={errorContext}>
                    <BaseSelect
                        {...restProps}
                        {...selectProps}
                        className={cn(styles.accountSelect, className)}
                        view='desktop'
                        Popover={Popover}
                        ref={ref}
                        Option={BaseOption}
                        Field={CustomField}
                        Optgroup={Optgroup}
                        OptionsList={OptionsList}
                        Arrow={Arrow}
                        optionClassName={cn(styles.option, styles[`size${size}`])}
                        size={size}
                        optionsListWidth='field'
                    />
                </ErrorContext.Provider>
            </AccountSelectContextProvider>
        );
    },
);
