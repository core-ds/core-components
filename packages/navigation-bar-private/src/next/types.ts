import { type CSSProperties, type MouseEventHandler, type ReactNode, type RefObject } from 'react';

export type HeaderMode = 'left' | 'relative' | 'absolute';

export type NavigationBarPrivateNextProps = {
    /** Слот снизу */
    bottomAddons?: ReactNode;

    /** Дополнительный класс нижнего слота */
    bottomAddonsClassName?: string;

    /** Контент шапки */
    children?: ReactNode;

    /** Дополнительный класс шапки */
    className?: string;

    /** Дополнительный класс контента шапки */
    contentClassName?: string;

    /** Идентификатор для автоматизированного тестирования */
    dataTestId?: string;

    /** Показывает кнопку «Назад» */
    hasBackButton?: boolean;

    /** Показывает кнопку закрытия */
    hasCloser?: boolean;

    /** Слот слева */
    leftAddons?: ReactNode;

    /** Обработчик клика по кнопке «Назад» */
    onBack?: () => void;

    /** Слот справа */
    rightAddons?: ReactNode;

    /** Ссылка на прокручиваемый контейнер */
    scrollableParentRef?: RefObject<HTMLDivElement>;

    /** Подзаголовок шапки */
    subtitle?: ReactNode;

    /** Заголовок шапки */
    title?: ReactNode;

    /**
     * Обрезает длинный заголовок
     * @default true
     */
    trim?: boolean;

    /**
     * CSS-класс слоя фона компактной шапки, который проявляется при прокрутке изображения.
     * По умолчанию используется стандартный цвет фона модалки.
     */
    headerBackgroundClassName?: string;

    /**
     * Обработчик клика по кнопке закрытия
     */
    onClose?: MouseEventHandler<HTMLButtonElement>;

    /**
     * Фоновое изображение шапки
     *
     * - `src` — адрес изображения;
     * - `aspectRatio` — соотношение ширины к высоте;
     * - `height` — минимальная высота в пикселях;
     * - `contentPlacement` — расположение контента: `over` — поверх картинки,
     *   `under` — под картинкой.
     *
     * Задаётся либо `aspectRatio`, либо `height`. Контент поверх картинки может растянуть шапку по высоте.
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
    'children' | 'contentClassName' | 'dataTestId' | 'subtitle' | 'title' | 'trim'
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
    'bottomAddons' | 'bottomAddonsClassName' | 'className' | 'scrollableParentRef'
> & {
    rowProps: NavigationRowBaseProps;
    contentProps: NavigationContentBaseProps;
};
