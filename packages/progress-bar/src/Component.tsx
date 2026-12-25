import React from 'react';
import cn from 'classnames';

import { normalizeTestId } from '@alfalab/core-components-shared';

import defaultColors from './default.module.css';
import styles from './index.module.css';
import invertedColors from './inverted.module.css';

export type ProgressBarProps = {
    /**
     * Значение заполненной части 0-100
     */
    value: number;

    /**
     * Css-класс для стилизации
     */
    className?: string;

    /**
     * Цвет заполнения
     */
    view?:
        | 'positive'
        | 'negative'
        | 'attention'
        | 'link'
        | 'tertiary'
        | 'secondary'
        | 'primary'
        | 'accent';

    /**
     * Размер компонента
     * @default 8
     */
    size?: 4 | 8;

    /**
     * Id компонента для тестов
     */
    dataTestId?: string;

    /**
     * Набор цветов для компонента
     */
    colors?: 'default' | 'inverted';
};

const colorStyles = {
    default: defaultColors,
    inverted: invertedColors,
};

export const ProgressBar = React.forwardRef<HTMLDivElement, ProgressBarProps>((props, ref) => {
    const {
        className,
        value,
        view = 'positive',
        size = 8,
        dataTestId,
        colors = 'default',
    } = normalizeTestId(props);
    const translateX = Math.max(-100, Math.min(0, value - 100));

    return (
        // eslint-disable-next-line jsx-a11y/control-has-associated-label
        <div
            role='progressbar'
            aria-valuenow={Math.round(value)}
            aria-valuemin={0}
            aria-valuemax={100}
            className={cn(
                styles.container,
                colorStyles[colors].container,
                styles[`size-${size}`],
                className,
            )}
            data-test-id={dataTestId}
            ref={ref}
        >
            <div
                className={cn(styles.filled, styles[view])}
                style={{ transform: `translateX(${translateX}%)` }}
            />
        </div>
    );
});

ProgressBar.displayName = 'ProgressBar';
