import { type HeaderMode } from './types';

export type TitleMarginParams = {
    headerMode: HeaderMode;
    hasBackButton: boolean;
    hasCloser: boolean;
    hasLeftAddons: boolean;
    hasRightAddons: boolean;
    leftAddonsWidth: number;
    rightAddonsWidth: number;
};

export type TitleMarginResult = {
    contentMargin: { left: number; right: number };
    mainLineMargin?: { left?: number; right?: number };
};

/** Фиксированная ширина одного control-элемента (closer/back button), см. их CSS. */
const CONTROL_WIDTH = 48;

type Side = 'left' | 'right';

const getMissingControlSide = ({
    hasBackButton,
    hasCloser,
}: Pick<TitleMarginParams, 'hasBackButton' | 'hasCloser'>): Side | undefined => {
    if (hasBackButton === hasCloser) {
        return undefined;
    }

    return hasBackButton ? 'right' : 'left';
};

const getMainLineMargin = (side: Side | undefined) => {
    const margin: NonNullable<TitleMarginResult['mainLineMargin']> = {};

    if (side) {
        margin[side] = CONTROL_WIDTH;
    }

    return margin;
};

const getAbsoluteTitleMargin = (missingControlSide: Side | undefined): TitleMarginResult => ({
    contentMargin: { left: 0, right: 0 },
    mainLineMargin: getMainLineMargin(missingControlSide),
});

const getRelativeTitleMargin = (
    { hasLeftAddons, hasRightAddons, leftAddonsWidth, rightAddonsWidth }: TitleMarginParams,
    missingControlSide: Side | undefined,
): TitleMarginResult => {
    const hasAddonOnMissingSide =
        (missingControlSide === 'left' && hasLeftAddons) ||
        (missingControlSide === 'right' && hasRightAddons);
    const mainLineMargin = getMainLineMargin(
        hasAddonOnMissingSide ? missingControlSide : undefined,
    );

    if (missingControlSide && hasLeftAddons && hasRightAddons) {
        return { contentMargin: { left: 0, right: 0 }, mainLineMargin };
    }

    const widthDifference = rightAddonsWidth - leftAddonsWidth;
    const marginSize = Math.abs(widthDifference) + (hasAddonOnMissingSide ? CONTROL_WIDTH : 0);
    const shouldAddLeftMargin =
        widthDifference > 0 || (missingControlSide === 'right' && hasAddonOnMissingSide);
    const contentMargin = shouldAddLeftMargin
        ? { left: marginSize, right: 0 }
        : { left: 0, right: marginSize };

    return { contentMargin, mainLineMargin };
};

/**
 * Компенсирует смещение заголовка шапки, когда левый блок (кнопка "назад" +
 * leftAddons) и правый блок (rightAddons + closer) не симметричны по ширине.
 *
 * - `contentMargin` — отступ у самого заголовка, по разнице реальных ширин
 *   блоков;
 * - `mainLineMargin` — фиксированный отступ 48px у всей строки шапки
 *   целиком, для случаев, где одной компенсации заголовка недостаточно.
 *
 * ## Левое выравнивание (`headerMode === 'left'`)
 *
 * Не производит никаких вычислений — всегда возвращает нулевой
 * `contentMargin` и пустой `mainLineMargin`, независимо от наличия
 * back/closer/addons. Аналог поведения `align='left'` в старом
 * `NavigationBarPrivate` (не next).
 *
 * ## Абсолютное центрирование (`headerMode === 'absolute'`)
 *
 * `contentMargin` не меняется. Асимметрию поправляет только сдвиг всей
 * строки — если есть только "назад" ИЛИ только closer (не оба и не ни
 * одного), строка сдвигается на 48px в сторону отсутствующего элемента.
 * Аддоны на этот расчёт не влияют.
 *
 * | back | closer | mainLineMargin      |
 * |:----:|:------:|:--------------------|
 * |  ✓   |   ✓    | —                    |
 * |  ✓   |   –    | `right: 48`          |
 * |  –   |   ✓    | `left: 48`           |
 * |  –   |   –    | —                    |
 *
 * ## Относительное центрирование (`headerMode === 'relative'`)
 *
 * Базовый расчёт: `contentMargin = |rightAddonsWidth - leftAddonsWidth|`,
 * добавляется с более лёгкой стороны. Плюс два частных случая:
 *
 * 1. **Один control-элемент, аддоны с обеих сторон.** contentMargin не
 *    нужен (аддоны уже уравновешивают друг друга), лишний control
 *    компенсируется сдвигом всей строки на 48px — как в `headerMode='absolute'`.
 *
 * 2. **Один control-элемент, аддон только на противоположной стороне.**
 *    К базовой разнице доплюсовывается `CONTROL_WIDTH` (реальная фиксированная
 *    ширина closer/back, см. их CSS) — а не ширина аддона. Отсюда инвариант:
 *    раз `.addon` имеет `min-width: 48px`, итоговый contentMargin здесь всегда
 *    равен реальной ширине одинокого аддона целиком, какой бы она ни была.
 *    Сдвиг заголовка и сдвиг строки применяются одновременно.
 *
 * Полная матрица по 16 комбинациям (✓/– = есть/нет; ширина каждого
 * addon-блока в таблице — 48px):
 *
 * | # | back | closer | leftAddons | rightAddons | contentMargin (left/right) | mainLineMargin |
 * |---|:----:|:------:|:----------:|:-----------:|:---------------------------:|:----------------|
 * | 1 | ✓ | ✓ | ✓ | ✓ | 0 / 0  | —           |
 * | 2 | ✓ | ✓ | ✓ | – | 0 / 48 | —           |
 * | 3 | ✓ | ✓ | – | ✓ | 48 / 0 | —           |
 * | 4 | ✓ | ✓ | – | – | 0 / 0  | —           |
 * | 5 | ✓ | – | ✓ | ✓ | 0 / 0  | `right: 48` |
 * | 6 | ✓ | – | ✓ | – | 0 / 96 | —           |
 * | 7 | ✓ | – | – | ✓ | 48 / 0 (п.2) | `right: 48` |
 * | 8 | ✓ | – | – | – | 0 / 48 | —           |
 * | 9 | – | ✓ | ✓ | ✓ | 0 / 0  | `left: 48`  |
 * | 10| – | ✓ | ✓ | – | 0 / 48 (п.2) | `left: 48`  |
 * | 11| – | ✓ | – | ✓ | 96 / 0 | —           |
 * | 12| – | ✓ | – | – | 48 / 0 | —           |
 * | 13| – | – | ✓ | ✓ | 0 / 0  | —           |
 * | 14| – | – | ✓ | – | 0 / 48 | —           |
 * | 15| – | – | – | ✓ | 48 / 0 | —           |
 * | 16| – | – | – | – | 0 / 0  | —           |
 *
 * Строки #7 и #10 — случай п.2: contentMargin и mainLineMargin применяются
 * одновременно.
 */
export const getUniversalModalTitleMargin = (params: TitleMarginParams): TitleMarginResult => {
    if (params.headerMode === 'left') {
        return { contentMargin: { left: 0, right: 0 }, mainLineMargin: {} };
    }

    const missingControlSide = getMissingControlSide(params);

    return params.headerMode === 'absolute'
        ? getAbsoluteTitleMargin(missingControlSide)
        : getRelativeTitleMargin(params, missingControlSide);
};
