import React, { type ReactNode } from 'react';
import cn from 'classnames';

import { ButtonMobile, type ButtonMobileProps } from '@alfalab/core-components-button/mobile';
import { normalizeTestId } from '@alfalab/core-components-shared';

import styles from './index.module.css';

export type KeyPadButtonProps<T> = {
    /**
     * Вид кнопки.
     */
    view: ButtonMobileProps['view'];

    /**
     * Значение.
     */
    children: T;

    /**
     * Дополнительный класс.
     */
    className?: string;

    /**
     * Дополнительный класс кнопки.
     */
    buttonClassName?: string;

    /**
     * Коллбэк нажатия на кнопку.
     */
    onClick?: (payload: T) => void;

    /**
     * Идентификатор для систем автоматизированного тестирования.
     */
    dataTestId?: string;
};

export function KeyPadButton<T extends ReactNode>(props: KeyPadButtonProps<T>) {
    const {
        children,
        onClick,
        className,
        view = 'secondary',
        buttonClassName,
        dataTestId,
    } = normalizeTestId(props);

    return (
        <div className={cn(styles.component, className)}>
            <ButtonMobile
                className={cn(styles.button, styles[view], buttonClassName)}
                view={view}
                onClick={() => onClick?.(children)}
                dataTestId={dataTestId}
            >
                {children}
            </ButtonMobile>
        </div>
    );
}
