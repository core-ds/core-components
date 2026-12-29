import React from 'react';
import cn from 'classnames';

import { normalizeTestId } from '@alfalab/core-components-shared';
import { formatAmount, THINSP } from '@alfalab/utils';

import { type AmountProps } from '../types';

import styles from './index.module.css';

/**
 * Компонент для отображения суммы, согласно следующему гайдлайну:
 * Не содержит стилей кроме неразрывности строки
 *
 * @deprecated Используйте основной компонент. Стилизацию можно настроить через пропсы
 */
export const PureAmount: React.FC<AmountProps> = (props) => {
    const {
        value,
        minority,
        currency,
        rightAddons,
        view = 'default',
        showPlus = false,
        className,
        dataTestId,
        codeFormat = 'symbolic',
    } = normalizeTestId(props);
    const { formatted, currencySymbol } = formatAmount({
        value,
        currency,
        minority,
        view,
        codeFormat,
    });

    return (
        <span className={cn(styles.component, className)} data-test-id={dataTestId}>
            {showPlus && value > 0 ? '+' : ''}
            {formatted}
            {currency ? `${THINSP}${currencySymbol}` : null}
            {rightAddons}
        </span>
    );
};
