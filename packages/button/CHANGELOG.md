# @alfalab/core-components-button

## 13.4.0

### Minor Changes

<sup><time>09.12.2026</time></sup>

#### [#2477](https://github.com/core-ds/core-components/pull/2477)

##### Button

- Добавлен проп `PComponent` для внутреннего использования

## 13.3.1

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-polymorphic@0.1.0

## 13.3.0

### Minor Changes

<sup><time>16.11.2026</time></sup>

#### [#2451](https://github.com/core-ds/core-components/pull/2451)

##### Button

- Добавлена возможность задать _полностью_ кастомный компонент для рендера через проп `as`. Использование данного проп не накладывает ограничения на компонент, такие как маппинг пропса `href` на `to`
- Проп `Component`, так же используемый для задания кастомного компонент для рендера, помечен `deprecated` и будет удален в следующей мажорной версии

### Patch Changes

<sup><time>16.11.2026</time></sup>

#### [#2451](https://github.com/core-ds/core-components/pull/2451)

##### ActionButton, CustomButton, IconButton, Button, PatternLockV1

- Рефакторинг, не влияющий на работу компонента

#### Обновлены зависимости

- @alfalab/core-components-polymorphic@0.0.1

## 13.2.5

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.4.0
- @alfalab/core-components-mq@6.0.10
- @alfalab/core-components-spinner@6.0.10

## 13.2.4

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.3.0
- @alfalab/core-components-mq@6.0.9
- @alfalab/core-components-spinner@6.0.9

## 13.2.3

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.4
- @alfalab/core-components-mq@6.0.8
- @alfalab/core-components-spinner@6.0.8

## 13.2.2

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.3
- @alfalab/core-components-mq@6.0.7
- @alfalab/core-components-spinner@6.0.7

## 13.2.1

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.2
- @alfalab/core-components-mq@6.0.6
- @alfalab/core-components-spinner@6.0.6

## 13.2.0

### Minor Changes

<sup><time>11.06.2026</time></sup>

#### [#2248](https://github.com/core-ds/core-components/pull/2248)

##### Button

- Добавлены пропсы дополнительных классов для `label` и `hint`

## 13.1.4

### Patch Changes

<sup><time>05.06.2026</time></sup>

#### [#2242](https://github.com/core-ds/core-components/pull/2242)

##### InternationalPhoneInput, NavigationBarPrivate, InputAutocomplete, KeyboardFocusable, SegmentedControl, DateRangeInput, FileUploadItem, IntlPhoneInput, SelectWithTags, ConfirmationV1, DateTimeInput, CalendarRange, ActionButton, ProductCover, AmountInput, Confirmation, RadioGroup, FilterTag, IconView, PureCell, Calendar, Carousel, Checkbox, Skeleton, Textarea, Gallery, Popover, Spinner, Button, Portal, Select, Shared, Switch, Input, Plate, Radio, Steps, Toast, Link, Tabs, Tag, Mq

- Апдейт версий пакета @alfalab/hooks

#### Обновлены зависимости

- @alfalab/core-components-spinner@6.0.5
- @alfalab/core-components-shared@2.2.1
- @alfalab/core-components-mq@6.0.5

## 13.1.3

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.0
- @alfalab/core-components-mq@6.0.4
- @alfalab/core-components-spinner@6.0.4

## 13.1.2

### Patch Changes

<sup><time>22.05.2026</time></sup>

#### [#2218](https://github.com/core-ds/core-components/pull/2218)

##### Button

- Исправлена высота текста `hint`

## 13.1.1

### Patch Changes

<sup><time>06.03.2026</time></sup>

#### [#2102](https://github.com/core-ds/core-components/pull/2102)

##### Vars

- Удален файл `no-typography-index.css`

- Обновлены зависимости
    - @alfalab/core-components-spinner@6.0.3
    - @alfalab/core-components-shared@2.1.1
    - @alfalab/core-components-mq@6.0.3

## 13.1.0

### Minor Changes

<sup><time>27.02.2026</time></sup>

#### [#2086](https://github.com/core-ds/core-components/pull/2086)

##### Button

- Добавлены `css` переменные для темизации подписи под лейблом (хинта):
    - `--button-accent-hint-color`
    - `--button-inverted-accent-hint-color`
    - `--button-mobile-primary-hint-color`
    - `--button-mobile-inverted-primary-hint-color`
    - `--button-mobile-accent-hint-color`
    - `--button-mobile-inverted-accent-hint-color`

### Patch Changes

<sup><time>27.02.2026</time></sup>

#### [#2086](https://github.com/core-ds/core-components/pull/2086)

##### Button

- Исправлено отображение подписи под лейблом (хинта) в заблокированном состоянии

## 13.0.2

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-shared@2.1.0
    - @alfalab/core-components-mq@6.0.2
    - @alfalab/core-components-spinner@6.0.2

## 13.0.1

### Patch Changes

<sup><time>05.02.2026</time></sup>

#### [#2047](https://github.com/core-ds/core-components/pull/2047)

- Корректная версия `alfasans`-пакетов в `package.json`

- Обновлены зависимости
    - @alfalab/core-components-mq@6.0.1
    - @alfalab/core-components-shared@2.0.1
    - @alfalab/core-components-spinner@6.0.1

## 13.0.0

### Major Changes

<sup><time>04.02.2026</time></sup>

#### [#1638](https://github.com/core-ds/core-components/pull/1638)

##### Button

- Удален `view=link` и `view=ghost`, которые были помечены как `deprecated` в `core-components@45.x.x`
- Удален `view=filled`, который был помечен как `deprecated` в `core-components@21.x.x`
- Удалены буквенные размеры компонента, которые были отмечены как `deprecated` в `core-components@44.x.x` (замените `xxs, xs, s, m, l, xl` на `32, 40, 48, 56, 64, 72` соответственно)

<sup><time>04.02.2026</time></sup>

#### [#2009](https://github.com/core-ds/core-components/pull/2009)

##### CSS переменные

- Удалены следующие css переменные, отвечающие за настройку шрифта:
    - `--bottom-sheet-subtitle-font-family`
    - `--bottom-sheet-subtitle-font-size`
    - `--bottom-sheet-subtitle-font-weight`
    - `--bottom-sheet-title-font-family`
    - `--bottom-sheet-title-font-size`
    - `--bottom-sheet-title-font-weight`
    - `--button-font-family`
    - `--button-font-weight`
    - `--calendar-month-only-header-font-family`
    - `--calendar-month-only-header-font-size`
    - `--calendar-month-only-header-font-weight`
    - `--circular-progress-bar-font-family`
    - `--circular-progress-bar-font-weight`
    - `--code-input-font-family`
    - `--code-input-font-size`
    - `--code-input-font-weight`
    - `--confirmation-header-desktop-font-family`
    - `--confirmation-header-desktop-font-size`
    - `--confirmation-header-desktop-font-weight`
    - `--confirmation-header-font-feature-settings`
    - `--confirmation-header-mobile-font-family`
    - `--confirmation-header-mobile-font-size`
    - `--confirmation-header-mobile-font-weight`
    - `--confirmation-input-font-family`
    - `--confirmation-input-font-size`
    - `--confirmation-input-font-weight`
    - `--confirmation-text-font-family`
    - `--confirmation-text-font-size`
    - `--confirmation-text-font-weight`
    - `--confirmation-title-font-family`
    - `--confirmation-title-font-feature-settings`
    - `--confirmation-title-font-size`
    - `--confirmation-title-font-weight`
    - `--form-control-font-family`
    - `--modal-header-desktop-font-family`
    - `--modal-header-desktop-font-weight`
    - `--modal-header-mobile-font-family`
    - `--modal-header-mobile-font-size`
    - `--modal-header-mobile-font-weight`
    - `--modal-l-header-desktop-font-size`
    - `--modal-s-header-desktop-font-size`
    - `--primary-tablist-font-feature-settings`
    - `--primary-tablist-l-font-family`
    - `--primary-tablist-l-font-size`
    - `--primary-tablist-l-font-weight`
    - `--primary-tablist-m-font-family`
    - `--primary-tablist-m-font-size`
    - `--primary-tablist-m-font-weight`
    - `--primary-tablist-mobile-font-family`
    - `--primary-tablist-mobile-font-size`
    - `--primary-tablist-mobile-font-weight`
    - `--primary-tablist-s-font-family`
    - `--primary-tablist-s-font-size`
    - `--primary-tablist-s-font-weight`
    - `--primary-tablist-xl-font-family`
    - `--primary-tablist-xl-font-size`
    - `--primary-tablist-xl-font-weight`
    - `--side-panel-header-desktop-font-family`
    - `--side-panel-header-desktop-font-weight`
    - `--side-panel-header-mobile-font-family`
    - `--side-panel-header-mobile-font-size`
    - `--side-panel-header-mobile-font-weight`
    - `--side-panel-s-header-desktop-font-size`
    - `--slider-input-font-weight`
    - `--sys-message-desktop-title-font-size`
    - `--sys-message-desktop-title-font-weight`
    - `--sys-message-mobile-title-font-size`
    - `--sys-message-mobile-title-font-weight`
    - `--sys-message-title-font-family`
    - `--toast-plate-title-font-weight`
    - `--universal-modal-header-desktop-font-family`
    - `--universal-modal-header-desktop-font-weight`
    - `--universal-modal-header-mobile-font-family`
    - `--universal-modal-header-mobile-font-size`
    - `--universal-modal-header-mobile-font-weight`

- Темизации, использовавшие указанные переменные, приведены к дизайну по-умолчанию

<sup><time>04.02.2026</time></sup>

#### [#1620](https://github.com/core-ds/core-components/pull/1620)

##### Shared

- Импорты browser и os утилит заменены с компаунд на атомарные

<sup><time>04.02.2026</time></sup>

#### [#1989](https://github.com/core-ds/core-components/pull/1989)

- Добавлен вариант пакета со шрифтом `Alfa Interface Sans`

<sup><time>04.02.2026</time></sup>

#### [#2030](https://github.com/core-ds/core-components/pull/2030)

##### Button

- Удален `view='tertiary'` у компонента `Button`, используйте `view='outlined'`.

### Patch Changes

<sup><time>04.02.2026</time></sup>

#### [#1898](https://github.com/core-ds/core-components/pull/1898)

- Добавлена поддержка `React@19.0.0`

- Обновлены зависимости
    - @alfalab/core-components-spinner@6.0.0
    - @alfalab/core-components-shared@2.0.0
    - @alfalab/core-components-mq@6.0.0

## 12.1.1

### Patch Changes

<sup><time>30.01.2026</time></sup>

#### [#2029](https://github.com/core-ds/core-components/pull/2029)

##### Button

- Помечен как deprecated `view='tertiary'`, использовать `view='outlined'`.

## 12.1.0

### Minor Changes

<sup><time>23.01.2026</time></sup>

#### [#1946](https://github.com/core-ds/core-components/pull/1946)

##### Attach, Button, CustomButton, PickerButton, CustomPickerButton, SidePanel

- Изменены border-radius во всех темах в desktop версии

## 12.0.2

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-shared@1.1.1
    - @alfalab/core-components-mq@5.0.2
    - @alfalab/core-components-spinner@5.0.2

## 12.0.1

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-shared@1.1.0
    - @alfalab/core-components-mq@5.0.1
    - @alfalab/core-components-spinner@5.0.1

## 12.0.0

### Major Changes

<sup><time>05.08.2025</time></sup>

#### [#1611](https://github.com/core-ds/core-components/pull/1611)

Обновлена сборка.

Добавлены пропущенные зависимости.

Синхронизированы версии зависимостей.

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-mq@5.0.0
    - @alfalab/core-components-shared@1.0.0
    - @alfalab/core-components-spinner@5.0.0

## 11.11.10

### Patch Changes

- Обновлены зависимости
    - shared@0.18.0
    - spinner@4.0.9

## 11.11.9

### Patch Changes

- Обновлены зависимости
    - shared@0.17.1
    - spinner@4.0.8

## 11.11.8

### Patch Changes

- Обновлены зависимости
    - shared@0.17.0
    - spinner@4.0.7

## 11.11.7

### Patch Changes

- Обновлены зависимости
    - spinner@4.0.6

## 11.11.6

### Patch Changes

<sup><time>28.02.2025</time></sup>

### [#1571](https://github.com/core-ds/core-components/pull/1571)

- Исправлено мигание цвета текста после лоадера для `view` 'accent' и 'primary'.

## 11.11.5

### Patch Changes

- Обновлены зависимости
    - shared@0.16.0
    - spinner@4.0.5

## 11.11.4

### Patch Changes

- Обновлены зависимости
    - shared@0.15.0
    - spinner@4.0.4

## 11.11.3

### Patch Changes

<sup><time>09.01.2025</time></sup>

### [#1461](https://github.com/core-ds/core-components/pull/1461)

- Обновление зависимостей

- Обновлены зависимости
    - spinner@4.0.3

## 11.11.2

### Patch Changes

<sup><time>26.12.2024</time></sup>

### [#1502](https://github.com/core-ds/core-components/pull/1502)

- Апдейт версий пакетов (в них починена сборка esm-версии): @alfalab/data, @alfalab/hooks, @alfalab/utils

- Обновлены зависимости
    - mq@4.4.1
    - shared@0.14.1
    - spinner@4.0.2

## 11.11.1

### Patch Changes

<sup><time>13.12.2024</time></sup>

### [#1478](https://github.com/core-ds/core-components/pull/1478)

- Вендор classnames обновлён 2.3.1 -> 2.5.1

<sup><time>13.12.2024</time></sup>

### [#1486](https://github.com/core-ds/core-components/pull/1486)

- Добавлены sideEffects: false. Помогает бандлерам убирать неиспользуемые части кода при сборке (treeshake). Часть 2.

- Обновлены зависимости
    - spinner@4.0.1

## 11.11.0

### Minor Changes

<sup><time>10.12.2024</time></sup>

### [#1446](https://github.com/core-ds/core-components/pull/1446)

- Изменены цвета для hint
- Изменена высота строки для размера 48, 56
- Добавлена минимальная высота для размера 48, 56

## 11.10.2

### Patch Changes

- Обновлены зависимости
    - mq@4.4.0

## 11.10.1

### Patch Changes

<sup><time>18.11.2024</time></sup>

### [#1426](https://github.com/core-ds/core-components/pull/1426)

- Добавлен пакет @alfalab/core-config для глобальных настроек библиотеки. В него включены параметры: breakpoint для переключения между десктопной и мобильной версиями и client для выбора версии по умолчанию при серверном рендеринге

- Обновлены зависимости
    - spinner@4.0.0
    - shared@0.14.0

## 11.10.0

### Minor Changes

<sup><time>24.10.2024</time></sup>

### [#1387](https://github.com/core-ds/core-components/pull/1387)

- Обновление темы corp

## 11.9.0

### Minor Changes

<sup><time>20.09.2024</time></sup>

### [#1213](https://github.com/core-ds/core-components/pull/1213)

- Добавлена возможность глобального переопределения breakpoint компонентов [Документация](https://core-ds.github.io/core-components/master/?path=/docs/instructions-breakpoints--docs)

### Patch Changes

- Обновлены зависимости
    - shared@0.13.0

## 11.8.0

### Minor Changes

<sup><time>20.09.2024</time></sup>

### [#1386](https://github.com/core-ds/core-components/pull/1386)

- Откат обновления темизации corp из версии 47.16.0

## 11.7.1

### Patch Changes

<sup><time>17.09.2024</time></sup>

### [#1364](https://github.com/core-ds/core-components/pull/1364)

- Убрана синяя браузерная подсветка при тапе

## 11.7.0

### Minor Changes

<sup><time>13.09.2024</time></sup>

### [#1360](https://github.com/core-ds/core-components/pull/1360)

- Обновление темы corp

### Patch Changes

<sup><time>13.09.2024</time></sup>

### [#1358](https://github.com/core-ds/core-components/pull/1358)

- Обновлены наименования переменных скругления

<sup><time>13.09.2024</time></sup>

### [#1369](https://github.com/core-ds/core-components/pull/1369)

- Заменили числовые значения скругления на переменные

<sup><time>13.09.2024</time></sup>

### [#1370](https://github.com/core-ds/core-components/pull/1370)

- Заменили числовые значения на переменные отступов

- Обновлены зависимости
    - shared@0.12.1

## 11.6.0

### Minor Changes

<sup><time>10.09.2024</time></sup>

### [#1347](https://github.com/core-ds/core-components/pull/1347)

- Добавлена сборка moderncssm (ES2020, esm, сырые css-модули, отключен импорт базовых токенов)

### Patch Changes

- Обновлены зависимости
    - spinner@3.5.0

## 11.5.5

### Patch Changes

<sup><time>04.09.2024</time></sup>

### [#1353](https://github.com/core-ds/core-components/pull/1353)

- Обновлены наименования переменных отступов

## 11.5.4

### Patch Changes

- Обновлены зависимости
    - shared@0.12.0

## 11.5.3

### Patch Changes

- Обновлены зависимости
    - mq@4.3.0

## 11.5.2

### Patch Changes

- Обновлены зависимости
    - spinner@3.4.0

## 11.5.1

### Patch Changes

- Обновлены зависимости
    - shared@0.11.0

## 11.5.0

### Minor Changes

<sup><time>27.06.2024</time></sup>

### [#1255](https://github.com/core-ds/core-components/pull/1255)

- Для предотвращения мерцания компонента в SSR добавлена возможность установки значения по умолчанию для useMatchMedia

### Patch Changes

<sup><time>27.06.2024</time></sup>

### [#1256](https://github.com/core-ds/core-components/pull/1256)

- Исправили стили для кнопки с view=filled

## 11.4.5

### Patch Changes

<sup><time>14.06.2024</time></sup>

### [#1235](https://github.com/core-ds/core-components/pull/1235)

- Добавлен параметр displayName для корректного отображения компонентов в React Devtools

## 11.4.4

### Patch Changes

<sup><time>13.06.2024</time></sup>

### [#1229](https://github.com/core-ds/core-components/pull/1229)

- Изменили цветовые токены: color-light-neutral-1500 -> color-light-neutral-translucent-1300, color-light-neutral-1500-inverted -> color-light-neutral-translucent-1300-inverted, color-static-neutral-1500 -> color-static-neutral-translucent-1300, color-static-neutral-1500-inverted -> color-static-neutral-translucent-1300-inverted

- Обновлены зависимости
    - spinner@3.3.1

## 11.4.3

### Patch Changes

- Обновлены зависимости
    - shared@0.10.0

## 11.4.2

### Patch Changes

<sup><time>27.04.2024</time></sup>

### [#1174](https://github.com/core-ds/core-components/pull/1174)

- Обновление библиотеки ui-primitives и зависящих от нее файлов.

## 11.4.1

### Patch Changes

<sup><time>19.04.2024</time></sup>

### [#1172](https://github.com/core-ds/core-components/pull/1172)

- Повышена специфичность для стилей, отвечающих за размеры кнопки text

## 11.4.0

### Minor Changes

<sup><time>22.03.2024</time></sup>

### [#1118](https://github.com/core-ds/core-components/pull/1118)

- Добавлены новые варианты кнопок: outlined, transparent, text. Они заменяют предыдущие варианты: tertiary, link, ghost соответственно. Link, ghost теперь deprecated
- Добавлен трансформер button-views-45 для замены предыдущих вариантов (link, ghost) кнопок на новые

## 11.3.0

### Minor Changes

<sup><time>12.02.2024</time></sup>

### [#1021](https://github.com/core-ds/core-components/pull/1021)

- Добавлены новые способы указать размеры - 32, 40, 48, 56, 64, 72. Буквенные значения размеров xxs, xs, s, m, l, xl теперь deprecated, используйте вместо них 32, 40, 48, 56, 64, 72 соответственно

### Patch Changes

- Обновлены зависимости
    - spinner@3.3.0

## 11.2.0

### Minor Changes

### [#1049](https://github.com/core-ds/core-components/pull/1049)

- Добавлена функция get{ComponentName}TestIds для поиска элементов. Подробное описание смотрите во вкладке Разработчику -> Использование dataTestId

### [#1080](https://github.com/core-ds/core-components/pull/1080)

- Добавлен новый проп allowBackdropFilter, который включает размытие фона для некоторых вариантов кнопок (secondary, accent + disabled, primary + disabled) и тегов (filled, outlined + checked + disabled)

## 11.1.1

### Patch Changes

- Обновлены зависимости
    - shared@0.9.1

## 11.1.0

### Minor Changes

### [#1001](https://github.com/core-ds/core-components/pull/1001)

- Добавлены свойства hint, textResizing и shape
- Изменен отступ до аддонов в размерах xxs, xs с 4px до 6px

### [#1003](https://github.com/core-ds/core-components/pull/1003)

- Цвет primary кнопки мобильного компонента в теме corp изменен на черный

### Patch Changes

- Обновлены зависимости
    - shared@0.9.0

## 11.0.0

### Major Changes

### [#979](https://github.com/core-ds/core-components/pull/979)

- Прекращена поддержка IE

## 10.0.2

### Patch Changes

### [#987](https://github.com/core-ds/core-components/pull/987)

- Немного изменена структура файлов в пакетах для корректной сборки в vite

## 10.0.1

### Patch Changes

### [#961](https://github.com/core-ds/core-components/pull/961)

- Добавлен блюр к полупрозрачным кнопкам

## 10.0.0

### Major Changes

### [#931](https://github.com/core-ds/core-components/pull/931)

- В компоненте Button цветовые токены изменены на новые (синхронизация и обновление цветовых токенов в рамках перевода их значений на базовую палитру).
- Удалена темизация для intranet, click, mobil

### Patch Changes

- Обновлены зависимости
    - spinner@3.2.0
    - shared@0.8.0

## 9.1.0

### Minor Changes

### [#944](https://github.com/core-ds/core-components/pull/944)

- Добавлен package.json с module полем в mobile, desktop, shared точки входа

### Patch Changes

- Обновлены зависимости
    - shared@0.7.0

## 9.0.6

### Patch Changes

### [#893](https://github.com/core-ds/core-components/pull/893)

- Исправлены типы

- Обновлены зависимости
    - shared@0.6.0

## 9.0.5

### Patch Changes

- Обновлены зависимости
    - shared@0.5.0

## 9.0.4

### Patch Changes

- Обновлены зависимости
    - shared@0.4.0

## 9.0.3

### Patch Changes

- Обновлены зависимости
    - shared@0.3.0

## 9.0.2

### Patch Changes

### [#801](https://github.com/core-ds/core-components/pull/801)

- Исправлена проблема со специфичностью некоторых стилей

## 9.0.1

### Patch Changes

- Обновлены зависимости
    - shared@0.2.0

## 9.0.0

### Major Changes

### [#687](https://github.com/core-ds/core-components/pull/687)

- Для компонента Button добавлены мобильная и адаптивная версии компонента. Responsive компонент теперь экспортируется из индексного файла

### Minor Changes

### [#713](https://github.com/core-ds/core-components/pull/713)

- Теперь каждый пакет публикуется с исходниками

### Patch Changes

- Обновлены зависимости
    - shared@0.1.0
    - mq@4.2.0
    - spinner@3.1.0

## 8.5.1

### Patch Changes

### [#766](https://github.com/core-ds/core-components/pull/766)

- Удален скрипт отправки статистики (send-stats)

- Обновлены зависимости
    - spinner@3.0.7

## 8.5.0

### Minor Changes

### [#741](https://github.com/core-ds/core-components/pull/741)

- Перевод corp темизации на bluetint цвета, приведение компонентов Input, Select к core темизации

## 8.4.0

### Minor Changes

### [#685](https://github.com/core-ds/core-components/pull/685)

- Добавлен проп spinnerClassName

### Patch Changes

### [#676](https://github.com/core-ds/core-components/pull/676)

- Обновлена зависимость @alfalab/hooks

- Обновлены зависимости
    - spinner@3.0.6

## 8.3.0

### Minor Changes

### [#658](https://github.com/core-ds/core-components/pull/658)

Изменения для Corp theme:

1. Перевод цветовой палитры с bluetint на indigo
2. Приведение компонентов Select, Input, Button к прошлому виду

## 8.2.0

### Minor Changes

### [#636](https://github.com/core-ds/core-components/pull/636)

- В компоненте Button удалена темизация site для всех view, кроме 'primary'

## 8.1.0

### Minor Changes

### [#631](https://github.com/core-ds/core-components/pull/631)

Перевод Corp темы с indigo на bluetint
Приведение компонентов Button, Input в Corp теме к default Core view

## 8.0.0

### Major Changes

### [#582](https://github.com/core-ds/core-components/pull/582)

Дефолтная тема сменит палитру Indigo на палитру Bluetint.

Основные изменения:

- Изменятся оттенки серого, тёмный режим начнёт выглядеть хорошо, а веб интерфейсы в дефолтной теме будут еще больше похожи на нативные мобильные.
- Вместе с изменением палитры будет перекрашена Primary-кнопка. Она станет чёрной, как в мобилке. Недавно добавленная Accent-кнопка останется красной.

Если в своём продукте вы хотите чтобы кнопки, которые используются у вас в интерфейсе, остались красными, то используйте [кодмод](https://www.npmjs.com/package/@alfalab/core-components-codemod/v/2.3.1), который заменит во всех кнопках view=primary на view=accent. Тогда они останутся красными.

Также если вы используете индексный файл с переменными (vars/index.css) , то рекомендуем вам [перейти на один из бандлов](https://github.com/core-ds/core-components/tree/master/packages/vars/src/bundle), подготовленных под продукты (например, vars/bundle/click.css).
В этих бандлах всегда будет правильный набор переменных для вашего продукта. Если в продукте встречаются очень старые deprecated цвета из файла vars/colors.css, дополнительно подключите его (Он всё ещё есть в индексном файле, но в бандлы его уже не добавляли).

### Patch Changes

### [#588](https://github.com/core-ds/core-components/pull/588)

- Добавлен \_\_esModule в cjs экспорт

- Обновлены зависимости
    - spinner@3.0.5

## 7.1.1

### Patch Changes

### [#543](https://github.com/core-ds/core-components/pull/543)

- Исправлен цвет лоадера в mobile, click, intranet темах

## 7.1.0

### Minor Changes

### [#527](https://github.com/core-ds/core-components/pull/527)

- Добавлен новый view: 'accent'

### Patch Changes

### [#526](https://github.com/core-ds/core-components/pull/526)

- В зависимости добавлена библиотека tslib

- Обновлены зависимости
    - spinner@3.0.4

## 7.0.5

### Patch Changes

### [#505](https://github.com/core-ds/core-components/pull/505)

- Исправлена позиция лоадера при display: block

## 7.0.4

### Patch Changes

### [#491](https://github.com/core-ds/core-components/pull/491)

- Обновлены внутренние переменные (themes/default.css) для размеров кнопок (xxs добавлен, xs исправлен)

## 7.0.3

### Patch Changes

### [#453](https://github.com/core-ds/core-components/pull/453)

- Отключен hover-эффект на touch устройствах

## 7.0.2

### Patch Changes

### [#418](https://github.com/core-ds/core-components/pull/418)

- Исправлена проблема с default-импортом в cjs форматах

- Обновлены зависимости
    - spinner@3.0.3

## 7.0.1

### Patch Changes

### [#359](https://github.com/core-ds/core-components/pull/359)

- Исправили disabled в режиме Ссылки

## 7.0.0

### Major Changes

### [#292](https://github.com/core-ds/core-components/pull/292)

- Новые стили кнопок в теме default
- Новый вид состояния loading во всех темах (Loader заменён на Spinner)<br />
- Исправлена высота кнопки ghost в размерах s/m/l/xl (увеличилась на 4px)<br />
- Исправлена ширина кнопок secondary/tertiary (уменьшилась на 2px)<br />

## 6.1.2

### Patch Changes

- [#282](https://github.com/core-ds/core-components/pull/282): Обновление vars из последней версии ui-primitives, удалены deprecated цвета и миксины типографики. Thanks [@Valeri8888](https://github.com/Valeri8888)

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [6.1.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@6.1.0...@alfalab/core-components-button@6.1.1) (2022-09-12)

### Bug Fixes

- **button:** increased click area of the active state ([#246](https://github.com/core-ds/core-components/issues/246)) ([8937248](https://github.com/core-ds/core-components/commit/8937248cbfe7a2f542855a0bba5bb472eb82a076))

# [6.1.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@6.0.2...@alfalab/core-components-button@6.1.0) (2022-09-02)

### Bug Fixes

- temporary fix for non-existing types ([#237](https://github.com/core-ds/core-components/issues/237)) ([cadb48c](https://github.com/core-ds/core-components/commit/cadb48cdc966690ceb26ed3f6c74f1af2481b6b0))

### Features

- testing-library versions update ([#216](https://github.com/core-ds/core-components/issues/216)) ([33b6225](https://github.com/core-ds/core-components/commit/33b62259a1332f535f367502590ea37e7ad051d4))

## [6.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@6.0.1...@alfalab/core-components-button@6.0.2) (2022-08-31)

### Bug Fixes

- fixed missing css vars ([#227](https://github.com/core-ds/core-components/issues/227)) ([42912d3](https://github.com/core-ds/core-components/commit/42912d306657490e8c7f577cb53120767d503fcb))

## [6.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@6.0.0...@alfalab/core-components-button@6.0.1) (2022-08-19)

**Note:** Version bump only for package @alfalab/core-components-button

# [6.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@5.3.2...@alfalab/core-components-button@6.0.0) (2022-08-17)

### Features

- removed dist directory in published packages ([#200](https://github.com/core-ds/core-components/issues/200)) ([8af8fee](https://github.com/core-ds/core-components/commit/8af8fee53ca0bd19fa2d1ca1422e0df23096e2c8))

### BREAKING CHANGES

- Изменена директория расположения индексных файлов в опубликованных пакетах (удалена
  директория dist)

## [5.3.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@5.3.1...@alfalab/core-components-button@5.3.2) (2022-08-17)

### Bug Fixes

- returned dist directory ([#199](https://github.com/core-ds/core-components/issues/199)) ([fabc15e](https://github.com/core-ds/core-components/commit/fabc15effa1457ca65ec7238206f1b1fc2a2a613))

## [5.3.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@5.3.0...@alfalab/core-components-button@5.3.1) (2022-08-11)

**Note:** Version bump only for package @alfalab/core-components-button

# [5.3.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@5.2.3...@alfalab/core-components-button@5.3.0) (2022-08-04)

### Features

- react 18 support ([#159](https://github.com/core-ds/core-components/issues/159)) ([2e6693c](https://github.com/core-ds/core-components/commit/2e6693c62f534e333aadb7d3fff4ffd78ac84c63))

## [5.2.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@5.2.2...@alfalab/core-components-button@5.2.3) (2022-07-18)

**Note:** Version bump only for package @alfalab/core-components-button

## [5.2.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@5.2.1...@alfalab/core-components-button@5.2.2) (2022-07-15)

### Bug Fixes

- bump packages version ([#153](https://github.com/core-ds/core-components/issues/153)) ([fd3e082](https://github.com/core-ds/core-components/commit/fd3e08205672129cdce04e1000c673f2cd9c10da))

## [5.2.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@5.2.0...@alfalab/core-components-button@5.2.1) (2022-07-14)

**Note:** Version bump only for package @alfalab/core-components-button

# [5.2.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@5.1.7...@alfalab/core-components-button@5.2.0) (2022-06-28)

### Features

- circumflexus retrieval ([#57](https://github.com/core-ds/core-components/issues/57)) ([3820da8](https://github.com/core-ds/core-components/commit/3820da818bcdcbee6904c648b3e29c3c828fe202))

## [5.1.7](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@5.1.6...@alfalab/core-components-button@5.1.7) (2022-06-23)

### Bug Fixes

- **button:** fix color secondary ([#92](https://github.com/core-ds/core-components/issues/92)) ([57b8e66](https://github.com/core-ds/core-components/commit/57b8e661b8f54acdfd0c235f58ebd59d66c116a4))
- fixed launch storybook in IE ([#52](https://github.com/core-ds/core-components/issues/52)) ([379528b](https://github.com/core-ds/core-components/commit/379528b4ee24183dec38930ea15a31661b994085))

## [5.1.6](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@5.1.5...@alfalab/core-components-button@5.1.6) (2022-06-03)

### Bug Fixes

- **button:** fix border-radius ([#63](https://github.com/core-ds/core-components/issues/63)) ([e09991e](https://github.com/core-ds/core-components/commit/e09991e07215b1ca19d4e66d189a1504be52aefd))

## [5.1.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@5.1.0...@alfalab/core-components-button@5.1.1) (2022-02-15)

**Note:** Version bump only for package @alfalab/core-components-button

# [5.1.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@5.0.5...@alfalab/core-components-button@5.1.0) (2022-02-09)

### Features

- **themes:** introducing intranet theme ([#983](https://github.com/core-ds/core-components/issues/983)) ([85eb9cf](https://github.com/core-ds/core-components/commit/85eb9cfffeef31b886c5123d6333e177c261ac62))

## [5.0.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@5.0.4...@alfalab/core-components-button@5.0.5) (2022-02-03)

### Bug Fixes

- **loader:** fix animation in IE ([#970](https://github.com/core-ds/core-components/issues/970)) ([03df943](https://github.com/core-ds/core-components/commit/03df9438f00bda639aae78aadb940161112a2672))

## [5.0.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@5.0.3...@alfalab/core-components-button@5.0.4) (2022-02-02)

### Bug Fixes

- **themes:** fix font weight mobile button ([#972](https://github.com/core-ds/core-components/issues/972)) ([447a89d](https://github.com/core-ds/core-components/commit/447a89dde25aa7659d771ae1c722086354323706))

## [5.0.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@5.0.2...@alfalab/core-components-button@5.0.3) (2021-12-29)

### Bug Fixes

- **button:** решение проблемы с тултипом и заблокированной кнопкой ([#920](https://github.com/core-ds/core-components/issues/920)) ([d04f311](https://github.com/core-ds/core-components/commit/d04f31109baf340a4dc7264d3b8ab13109a5a68c)), closes [#799](https://github.com/core-ds/core-components/issues/799)
- **button:** убраны лишние отступы для вида ghost ([#933](https://github.com/core-ds/core-components/issues/933)) ([f43cdf6](https://github.com/core-ds/core-components/commit/f43cdf6afe349d2c7cb0d8436123e63aed347b54))

## [5.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@5.0.1...@alfalab/core-components-button@5.0.2) (2021-12-14)

### Bug Fixes

- **button:** удален вызов console.warn, если process.env.NODE_ENV !== 'development' ([d3e14ce](https://github.com/core-ds/core-components/commit/d3e14cef7835b5512e4848c5a1048475a8990018))

## [5.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@5.0.0...@alfalab/core-components-button@5.0.1) (2021-12-08)

### Bug Fixes

- актуализируем @alfalab/utils ([#897](https://github.com/core-ds/core-components/issues/897)) ([30fb88e](https://github.com/core-ds/core-components/commit/30fb88eee36f68cabf80069e5125d911fabde4a5))

# [5.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@4.4.0...@alfalab/core-components-button@5.0.0) (2021-11-26)

### Features

- **button:** добавлена кнопка размера 40px, изменены скругления ([#886](https://github.com/core-ds/core-components/issues/886)) ([88e657a](https://github.com/core-ds/core-components/commit/88e657a9f0f68b8b58f6e9437053954ee984f83c)), closes [#890](https://github.com/core-ds/core-components/issues/890)

### BREAKING CHANGES

- **button:** Кнопка размера xs теперь имеет размер 40px. Тем, кто использовал размер xs, надо
  заменить размер на xxs. Можно воспользоваться codemod.

- feat(codemod): add button xs to xxs transformer

- feat(tag): добавлен тэг размера 40px, изменены отступы

Добавлен тэг размером 40px, изменены отступы. Тем, кто использовал размер xs, надо заменить размер
на xxs.

- **button:** Тэг размера xs теперь имеет размер 40px. Тем, кто использовал размер xs, надо
  заменить размер на xxs. Можно воспользоваться codemod.

- test: update screenshots

- test: update screenshots

- feat(button): linter fix

- feat(button): fix min-width

- feat(tag): remove vertical paddings

- feat(tag): remove vertical paddings

- feat(button): updates

# [4.4.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@4.3.0...@alfalab/core-components-button@4.4.0) (2021-09-14)

### Features

- **vars:** updated colors and typography from latest alfa-ui-primitives ([#803](https://github.com/core-ds/core-components/issues/803)) ([0d5b2a3](https://github.com/core-ds/core-components/commit/0d5b2a30a78e70392dd505790a92bc3bc83f9386))

# [4.3.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@4.2.0...@alfalab/core-components-button@4.3.0) (2021-08-27)

### Features

- custom components for button and link ([#814](https://github.com/core-ds/core-components/issues/814)) ([a623dd0](https://github.com/core-ds/core-components/commit/a623dd021ef611f9994a6587ba6a0d0ee9d8929c))

# [4.2.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@4.1.0...@alfalab/core-components-button@4.2.0) (2021-08-04)

### Features

- add mods colors ([#770](https://github.com/core-ds/core-components/issues/770)) ([fe985f4](https://github.com/core-ds/core-components/commit/fe985f467b4d47a5152e168d2ab3846872d1a574))

# [4.1.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@4.0.2...@alfalab/core-components-button@4.1.0) (2021-07-23)

### Features

- **input:** input mobile theme (PDS-241) ([#737](https://github.com/core-ds/core-components/issues/737)) ([88f6f7c](https://github.com/core-ds/core-components/commit/88f6f7c58968b9564970eaa3d759aa2bc275ca7e))
- add mobile theme for tag, radio, checkbox (PDS-244/247/248) ([#717](https://github.com/core-ds/core-components/issues/717)) ([36e2d99](https://github.com/core-ds/core-components/commit/36e2d99c716a03e7f319439df9ca47ec43ad4b71))

## [4.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@4.0.1...@alfalab/core-components-button@4.0.2) (2021-07-19)

**Note:** Version bump only for package @alfalab/core-components-button

## [4.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@4.0.0...@alfalab/core-components-button@4.0.1) (2021-07-09)

**Note:** Version bump only for package @alfalab/core-components-button

# [4.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@3.0.1...@alfalab/core-components-button@4.0.0) (2021-07-08)

### Features

- upgrade storybook ([#696](https://github.com/core-ds/core-components/issues/696))

## [3.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@3.0.0...@alfalab/core-components-button@3.0.1) (2021-05-31)

**Note:** Version bump only for package @alfalab/core-components-button

# [3.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@2.3.2...@alfalab/core-components-button@3.0.0) (2021-05-25)

### Features

- **button:** add inverted ([#649](https://github.com/core-ds/core-components/issues/649)) ([be321b0](https://github.com/core-ds/core-components/commit/be321b07e99d20824138ad65141f3fbed1b6e315)), closes [#658](https://github.com/core-ds/core-components/issues/658) [#657](https://github.com/core-ds/core-components/issues/657)

### BREAKING CHANGES

- **button:** remove inverted themes

## [2.3.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@2.3.1...@alfalab/core-components-button@2.3.2) (2021-05-25)

**Note:** Version bump only for package @alfalab/core-components-button

## [2.3.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@2.3.0...@alfalab/core-components-button@2.3.1) (2021-05-18)

### Bug Fixes

- **button:** loader position in ie ([#661](https://github.com/core-ds/core-components/issues/661)) ([6f0ddab](https://github.com/core-ds/core-components/commit/6f0ddab3a3e59672f20b0f2239a4de6ba548edb1))

# [2.3.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@2.2.0-beta.4...@alfalab/core-components-button@2.3.0) (2021-05-07)

### Features

- **button:** fix version ([#648](https://github.com/core-ds/core-components/issues/648)) ([ec51599](https://github.com/core-ds/core-components/commit/ec5159910a7fdc103d4f4e8d3d4198db3ffbdcc8))

# [2.2.0-beta.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@2.2.0-beta.3...@alfalab/core-components-button@2.2.0-beta.4) (2021-05-07)

### Features

- **button:** add loader minimal display interval ([#634](https://github.com/core-ds/core-components/issues/634)) ([d2f7edc](https://github.com/core-ds/core-components/commit/d2f7edc52c3e43ce3f5db8250446227b869ab731))

# [2.2.0-beta.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@2.2.0-beta.2...@alfalab/core-components-button@2.2.0-beta.3) (2021-04-28)

### Features

- **button:** experimental active transform (site theme) ([a741e4f](https://github.com/core-ds/core-components/commit/a741e4fb73716902e6a72957e672921c21e7696b))

# [2.2.0-beta.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@2.2.0...@alfalab/core-components-button@2.2.0-beta.2) (2021-04-26)

**Note:** Version bump only for package @alfalab/core-components-button

# [2.2.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@2.1.7...@alfalab/core-components-button@2.2.0) (2021-04-01)

### Features

- **button:** updated xs button font-weight ([#599](https://github.com/core-ds/core-components/issues/599)) ([b05a554](https://github.com/core-ds/core-components/commit/b05a5547c97afba0d66489eca83a7a04d6c24283))

## [2.1.7](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@2.1.6...@alfalab/core-components-button@2.1.7) (2021-03-30)

**Note:** Version bump only for package @alfalab/core-components-button

## [2.1.6](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@2.1.5...@alfalab/core-components-button@2.1.6) (2021-03-24)

**Note:** Version bump only for package @alfalab/core-components-button

## [2.1.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@2.1.4...@alfalab/core-components-button@2.1.5) (2021-03-19)

### Bug Fixes

- **button:** fixed alignment of several buttons in a row ([#561](https://github.com/core-ds/core-components/issues/561)) ([8d9e1e2](https://github.com/core-ds/core-components/commit/8d9e1e2f7a4ba8c5c986bb833f7424b38601d463))

## [2.1.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@2.1.2...@alfalab/core-components-button@2.1.4) (2021-03-18)

### Bug Fixes

- one more sborka bug ([#579](https://github.com/core-ds/core-components/issues/579)) ([9fbe0be](https://github.com/core-ds/core-components/commit/9fbe0beca56ec5971de78b3f6cda25305b260efc))

## [2.1.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@2.1.0...@alfalab/core-components-button@2.1.2) (2021-03-16)

### Bug Fixes

- border-radius in packages ([781749e](https://github.com/core-ds/core-components/commit/781749ef38aefd5a6707ac56d2e297dce9f3e073))

# [2.1.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@2.0.2...@alfalab/core-components-button@2.1.0) (2021-03-15)

### Features

- **vars:** introducing border-radius vars ([1a6fb28](https://github.com/core-ds/core-components/commit/1a6fb287bcfab50048c3a9100645b4dee8cd3395))

## [2.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@2.0.1...@alfalab/core-components-button@2.0.2) (2021-03-14)

### Bug Fixes

- **button:** set type button by default ([#564](https://github.com/core-ds/core-components/issues/564)) ([59fdefd](https://github.com/core-ds/core-components/commit/59fdefd4f37fbe589840aa8944d88bde5b8cda6e))

## [2.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@2.0.0...@alfalab/core-components-button@2.0.1) (2021-03-10)

**Note:** Version bump only for package @alfalab/core-components-button

# [2.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@1.15.4...@alfalab/core-components-button@2.0.0) (2021-03-04)

### Features

- size vars (xs/s/m/l/xl → 32/48/56/64/72) ([d7254d2](https://github.com/core-ds/core-components/commit/d7254d2963106663e8f04b84bc747b38e4f57632))
- **button:** changed size L (72 → 64), added size XL (72) ([051d964](https://github.com/core-ds/core-components/commit/051d964e83fd7af3703c82facf75345eca66915b))

### BREAKING CHANGES

- **button:** size L changed to size XL

## [1.15.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@1.15.3...@alfalab/core-components-button@1.15.4) (2021-03-03)

**Note:** Version bump only for package @alfalab/core-components-button

## [1.15.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@1.15.2...@alfalab/core-components-button@1.15.3) (2021-03-03)

**Note:** Version bump only for package @alfalab/core-components-button

## [1.15.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@1.15.1...@alfalab/core-components-button@1.15.2) (2021-03-03)

**Note:** Version bump only for package @alfalab/core-components-button

## [1.15.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@1.15.0...@alfalab/core-components-button@1.15.1) (2021-02-20)

**Note:** Version bump only for package @alfalab/core-components-button

# [1.15.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@1.14.1...@alfalab/core-components-button@1.15.0) (2021-02-19)

### Features

- **button:** add rel='noopener noreferrer' if target='blank' ([#522](https://github.com/core-ds/core-components/issues/522)) ([a1da871](https://github.com/core-ds/core-components/commit/a1da87118a32195ba844c239f5a0f73e164faa6f))

## [1.14.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@1.14.0...@alfalab/core-components-button@1.14.1) (2021-02-18)

### Bug Fixes

- update versions ([#525](https://github.com/core-ds/core-components/issues/525)) ([31b2e4c](https://github.com/core-ds/core-components/commit/31b2e4c92fde6e2b63a3391a4e053cd328e93e70))

# [@alfalab/core-components-button-v1.7.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-button@1.6.7...@alfalab/core-components-button@1.7.0) (2020-11-25)

### Bug Fixes

- slightly better and safer ie fixes ([0e34b4f](https://github.com/core-ds/core-components/commit/0e34b4fb9800a435c05dc8f83146ce5617cf99a5))

### Features

- **button:** design review fixes ([e8f5faf](https://github.com/core-ds/core-components/commit/e8f5faf42b2ea98eff7d5914076a1916008b13b9))
