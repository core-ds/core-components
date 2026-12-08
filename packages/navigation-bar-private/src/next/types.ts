import { type CSSProperties, type MouseEventHandler, type RefObject } from 'react';

import { type NavigationBarPrivateProps } from '../types';

export type HeaderMode = 'left' | 'relative' | 'absolute';

// TODO ограничить доступ ко всем типам за исключением стилеобразующих
// todo убрать типизицаю NavigationBarPrivateProps
export type NavigationBarPrivateNextProps = Omit<
    NavigationBarPrivateProps,
    | 'align'
    | 'backButtonClassName'
    | 'backButtonProps'
    | 'closerClassName'
    | 'closerIcon'
    | 'closerProps'
    | 'colors'
    | 'onClose'
    | 'titleSize'
    | 'sticky'
    | 'imageUrl'
    | 'view'
> & {
    headerBackgroundClassName?: string;

    /**
     * Обработчик клика по кнопке закрытия
     */
    onClose?: MouseEventHandler<HTMLButtonElement>;

    /**
     * Фоновое изображение шапки
     *
     * - `src` — адрес изображения;
     * - `aspectRatio` — фиксированное соотношение сторон шапки (ширина / высота);
     * - `height` — фиксированная высота шапки;
     * - `contentPlacement` — расположение контента: `over` — поверх картинки,
     *   `under` — под картинкой, размеры задают только картинку.
     *
     * Задаётся либо `aspectRatio`, либо `height`. Контент может растянуть шапку по высоте.
     * @default contentPlacement over
     */
    image?: { src: string; contentPlacement?: 'over' | 'under' } & (
        | { aspectRatio: number; height?: never }
        | { height: number; aspectRatio?: never }
    );

    /**
     * Режим формулы компенсации отступов главной строки шапки
     *
     * - `relative` — реальное центрирование с учётом фактической ширины
     *   left/right addons;
     * - `absolute` — математическое центрирование строки целиком, аддоны
     *   не учитываются;
     * - `left` — заглушка без какой-либо компенсации отступов.
     * @default relative
     */
    headerMode?: HeaderMode;
};

export type HeaderImage = NonNullable<NavigationBarPrivateNextProps['image']>;

export type NavigationRowBaseProps = Pick<
    NavigationBarPrivateNextProps,
    | 'addonClassName'
    | 'dataTestId'
    | 'hasBackButton'
    | 'hasCloser'
    | 'leftAddons'
    | 'onBack'
    | 'onClose'
    | 'rightAddons'
> & {
    headerMode: HeaderMode;
};

export type NavigationContentBaseProps = Pick<
    NavigationBarPrivateNextProps,
    | 'children'
    | 'contentClassName'
    | 'dataTestId'
    | 'subtitle'
    | 'subtitleClassName'
    | 'title'
    | 'titleClassName'
    | 'titleRef'
    | 'trim'
>;

export type NavigationContentAppearance = {
    extraClassName?: string;
    hidden?: boolean;
    style?: CSSProperties;
    wrapperRef?: RefObject<HTMLDivElement>;
};

export type TitleSlots = {
    mainContent?: NavigationContentAppearance;
    compactContent?: NavigationContentAppearance;
    bottomContent?: NavigationContentAppearance;
};

export type NavigationBarLayoutProps = Pick<
    NavigationBarPrivateNextProps,
    'bottomAddons' | 'bottomAddonsClassName' | 'className' | 'dataName' | 'scrollableParentRef'
> & {
    rowProps: NavigationRowBaseProps;
    contentProps: NavigationContentBaseProps;
};
