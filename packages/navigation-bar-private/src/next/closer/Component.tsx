import React, { type ButtonHTMLAttributes, type ElementType, type FC } from 'react';
import cn from 'classnames';

import { IconButton, type IconButtonProps } from '@alfalab/core-components-icon-button';
import { CrossMIcon } from '@alfalab/icons-glyph/CrossMIcon';

import defaultColors from './default.module.css';
import styles from './index.module.css';
import invertedColors from './inverted.module.css';

const colorStyles = {
    default: defaultColors,
    inverted: invertedColors,
} as const;

export interface CloserProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    /**
     * Вид компонента для совместимости с прежними вызовами
     */
    view?: 'desktop' | 'mobile';

    /**
     * Дополнительный класс
     */
    className?: string;

    /**
     * Дополнительный класс для внутреннего компонента кнопки
     */
    buttonClassName?: string;

    /**
     * Позиция крестика
     */
    align?: 'left' | 'right';

    /**
     * Фиксирует крестик
     */
    sticky?: boolean;

    /**
     * Иконка
     */
    icon?: ElementType;

    /**
     * Размер компонента
     * @default 32
     */
    size?: IconButtonProps['size'];

    /**
     * Набор цветов для компонента
     */
    colors?: IconButtonProps['colors'];

    /**
     * Идентификатор для систем автоматизированного тестирования
     */
    dataTestId?: string;

    /**
     * Коллбэк закрытия.
     */
    onClose?: (
        event: React.MouseEvent<HTMLElement> | React.KeyboardEvent<HTMLElement>,
        reason?: 'backdropClick' | 'escapeKeyDown' | 'closerClick',
    ) => void;
}

// TODO для next шапки сделать новые кнопки
export const Closer: FC<CloserProps> = ({
    view,
    className,
    buttonClassName,
    sticky,
    icon = CrossMIcon,
    size = 32,
    colors = 'default',
    dataTestId,
    onClose,
    ...restProps
}) => {
    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        onClose?.(event, 'closerClick');
    };

    return (
        <div
            className={cn(styles.closer, className, {
                [styles.sticky]: sticky,
            })}
        >
            <IconButton
                size={size}
                className={cn(
                    styles.button,
                    colorStyles[colors].button,
                    buttonClassName,
                    colorStyles[colors].mobile,
                )}
                aria-label='закрыть'
                onClick={handleClick}
                icon={icon}
                colors={colors}
                dataTestId={dataTestId}
                {...restProps}
            />
        </div>
    );
};
