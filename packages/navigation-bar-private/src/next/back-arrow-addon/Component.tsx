import React, { type ComponentType, type SVGProps } from 'react';
import cn from 'classnames';

import { ButtonDesktop, type ButtonDesktopProps } from '@alfalab/core-components-button/desktop';
import { TypographyText } from '@alfalab/core-components-typography';
import { ArrowLeftMIcon } from '@alfalab/icons-glyph/ArrowLeftMIcon';

import defaultColors from './default.module.css';
import styles from './index.module.css';
import invertedColors from './inverted.module.css';

const colorStyles = {
    default: defaultColors,
    inverted: invertedColors,
};

type ColorType = 'default' | 'inverted';

// todo полностю переработать next версию
export interface BackArrowAddonProps extends React.HTMLAttributes<HTMLButtonElement> {
    /**
     * Текст после иконки
     */
    text?: string | null;

    /**
     * Дополнительный класс
     */
    className?: string;

    /**
     * Прозрачность текста
     */
    textOpacity?: number;

    /**
     * Размер компонента
     * @default 32
     */
    size?: ButtonDesktopProps['size'];

    /**
     * Обработчик клика
     */
    onClick?: () => void;

    /**
     * Набор цветов для компонента
     */
    colors?: ColorType;

    /**
     * Дополнительный класс обертки иконки
     */
    iconWrapperClassName?: string;

    /**
     * Иконка
     */
    icon?: ComponentType<SVGProps<SVGSVGElement>>;
}

// TODO для next шапки сделать новые кнопки
export const BackArrowAddon: React.FC<BackArrowAddonProps> = ({
    text = 'Назад',
    onClick,
    className,
    textOpacity = 1,
    size = 32,
    colors = 'default',
    icon: Icon = ArrowLeftMIcon,
    iconWrapperClassName,
    ...htmlAttributes
}) => {
    return (
        <ButtonDesktop
            view='text'
            size={size}
            onClick={onClick}
            aria-label='назад'
            className={cn(
                styles.component,
                colorStyles[colors].component,
                styles.mobileComponent,
                className,
            )}
            {...htmlAttributes}
        >
            <div className={styles.flex}>
                <div
                    className={cn(
                        styles.iconWrapper,
                        iconWrapperClassName,
                        styles.mobileWrapper,
                        colorStyles[colors].mobileWrapper,
                    )}
                >
                    <Icon />
                </div>
                {textOpacity > 0 && text && (
                    <TypographyText
                        className={cn(styles.text, colorStyles[colors].text)}
                        view='component-primary'
                        weight='medium'
                        style={{ opacity: textOpacity }}
                    >
                        {text}
                    </TypographyText>
                )}
            </div>
        </ButtonDesktop>
    );
};
