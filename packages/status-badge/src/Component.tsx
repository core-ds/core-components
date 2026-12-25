import React from 'react';
import cn from 'classnames';

import { normalizeTestId } from '@alfalab/core-components-shared';

import { useStatusBadgeIcon } from './hooks/useStatusBadgeIcon';
import {
    type StatusBadgeCustomIcon,
    type StatusBadgeSizes,
    type StatusBadgeViews,
} from './types/statusBadgePropTypes';

import defaultColors from './default.module.css';
import styles from './index.module.css';
import invertedColors from './inverted.module.css';

const colorStyles = {
    default: defaultColors,
    inverted: invertedColors,
};

export type StatusBadgeProps = {
    /**
     * Дополнительный класс
     */
    className?: string;

    /**
     * Размер компонента
     * @default 24
     */
    size?: StatusBadgeSizes;

    /**
     * Набор цветов для компонента
     */
    colors?: 'default' | 'inverted';

    /**
     * Вид бейджа.
     */
    view: StatusBadgeViews;

    /**
     * Идентификатор для систем автоматизированного тестирования
     */
    dataTestId?: string;

    /**
     * Кастомные иконки
     */
    customIcons?: StatusBadgeCustomIcon;
};

export const StatusBadge = (props: StatusBadgeProps) => {
    const {
        className,
        dataTestId,
        size = 24,
        view,
        colors = 'default',
        customIcons,
    } = normalizeTestId(props);
    const { Icon } = useStatusBadgeIcon(view, size, customIcons);

    return (
        <div
            className={cn(
                styles.component,
                className,
                styles[`size-${size}`],
                colorStyles[colors].component,
                colorStyles[colors][view],
            )}
            data-test-id={dataTestId}
        >
            <Icon />
        </div>
    );
};
