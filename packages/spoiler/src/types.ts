import { type HTMLAttributes, type ReactNode } from 'react';

export interface SpoilerProps
    extends Omit<
        HTMLAttributes<HTMLElement>,
        'children' | 'dangerouslySetInnerHTML' | 'color' | 'onTransitionEnd'
    > {
    /** Содержимое, которое нужно скрыть: текст, изображение, иконка или блок. */
    children: ReactNode;
    /** Область покрытия: строки текста или весь контейнер элемента. @default text */
    mode?: 'text' | 'element';
    /** Если true, маска скрывает содержимое; если false — содержимое видно. */
    in: boolean;
    /** Вызывается после завершённой смены состояния с итоговой видимостью маски. */
    onTransitionEnd?: (maskVisible: boolean) => void;
    /** Расширять облако при наведении мыши. Не влияет на отталкивание точек от курсора. @default true */
    expandOnHover?: boolean;
    /** Отталкивать частицы от курсора мыши. Не влияет на расширение облака. @default true */
    repelParticlesOnHover?: boolean;
    /** Набор цветов компонента. @default default */
    colors?: 'default' | 'inverted';
    /** Дополнительный класс корневого элемента. */
    className?: string;
    /** Идентификатор для систем автоматизированного тестирования. */
    dataTestId?: string;
}
