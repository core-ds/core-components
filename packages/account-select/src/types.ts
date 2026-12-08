import { type SingleProps } from '@alfalab/core-components-product-cover/typings';
import { type BaseSelectProps } from '@alfalab/core-components-select/shared';

export interface CardData {
    number: string;
    expiryDate?: string | Date;
    CVC?: string;
}

export interface CardAddingProps {
    /**
     * Плейсхолдер
     */
    placeholder?: string;
    /**
     * Идентификатор для тестирования
     */
    dataTestId?: string;

    /**
     * Название пункта добавления новой карты
     * @default 'Новая карта'
     */
    text?: string;

    /**
     * Обработчик ввода для новой карты
     */
    onInput?: (value: CardData) => void;

    /**
     * Обработчик отправки новой карты
     */
    onSubmit?: (value: CardData) => void;

    /**
     * Данные карты для отображения
     */
    cardImage?: Omit<SingleProps, 'cardNumber'>;

    /**
     * Нужно ли отображать поле для ввода CVC
     */
    needCVC?: boolean;

    /**
     * Нужно ли отображать поле для ввода срока действия карты
     */
    needExpiryDate?: boolean;

    /**
     * Нужно ли отправлять срок действия карты в формате Date
     */
    expiryAsDate?: boolean;
}

export interface AccountSelectOption {
    /** Уникальный идентификатор счёта или карты */
    id: string;
    type: 'account' | 'card';
    text: string;
    /** Сумма в минорных единицах */
    amount: number;
    disabled?: boolean;
}

export interface AccountSelectProps
    extends Pick<
        BaseSelectProps,
        | 'id'
        | 'name'
        | 'dataTestId'
        | 'className'
        | 'disabled'
        | 'size'
        | 'block'
        | 'label'
        | 'placeholder'
        | 'hint'
        | 'error'
        | 'open'
        | 'defaultOpen'
        | 'onOpen'
    > {
    options: AccountSelectOption[];

    /**
     * Идентификатор выбранного счёта или карты. Для новой карты используется ADD_CARD_KEY.
     * null означает отсутствие выбора.
     */
    selected?: string | null;

    /** Обработчик изменения выбора */
    onChange?: (payload: { selected: string | null; name?: string }) => void;

    /**
     * Пропсы для добавления новой карты
     */
    cardAddingProps?: CardAddingProps;
}

export interface AccountSelectResponsiveProps extends AccountSelectProps {
    /**
     * Контрольная точка, с нее начинается desktop версия
     * @default 1024
     */
    breakpoint?: number;

    /**
     * Версия, которая будет использоваться при серверном рендеринге
     */
    client?: 'desktop' | 'mobile';
}
