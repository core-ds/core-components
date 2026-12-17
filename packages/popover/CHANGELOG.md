# @alfalab/core-components-popover

## 8.1.7

### Patch Changes

<sup><time>04.12.2026</time></sup>

#### [#2482](https://github.com/core-ds/core-components/pull/2482)

##### Popover

- Исправлено положение стрелки при выравнивании поповера по краю маленького якоря

## 8.1.6

### Patch Changes

<sup><time>16.11.2026</time></sup>

#### [#2454](https://github.com/core-ds/core-components/pull/2454)

##### AmountInput, CodeInput, Calendar, Popover, Input, SelectWithTags, UniversalModal, Tabs

- Внутренние улучшения, не влияющие на работу компонента

## 8.1.5

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.4.0
- @alfalab/core-components-portal@5.0.7

## 8.1.4

### Patch Changes

<sup><time>02.10.2026</time></sup>

#### [#2396](https://github.com/core-ds/core-components/pull/2396)

##### Popover

- Исправлены случаи, когда контент не появлялся с первого раза

#### Обновлены зависимости

- @alfalab/core-components-shared@2.3.0
- @alfalab/core-components-portal@5.0.6

## 8.1.3

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.4
- @alfalab/core-components-portal@5.0.5

## 8.1.2

### Patch Changes

<sup><time>16.08.2026</time></sup>

#### [#2320](https://github.com/core-ds/core-components/pull/2320)

##### IntlPhoneInput, MaskedInput, WithSuffix, Calendar, Textarea, Popover, Tooltip

- Исправление работы `ref`, которое могло вызывать ошибку `Maximum update depth exceeded`

## 8.1.1

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.3
- @alfalab/core-components-portal@5.0.4

## 8.1.0

### Minor Changes

<sup><time>01.07.2026</time></sup>

#### [#2257](https://github.com/core-ds/core-components/pull/2257)

##### Popover

- Добавлен проп `widthProp` `('width' /* @default */ | 'minWidth')`, указывающий какое свойство задействуется при использовании размера родительского элемента `useAnchorWidth={true}`

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.2
- @alfalab/core-components-portal@5.0.3

## 8.0.5

### Patch Changes

<sup><time>05.06.2026</time></sup>

#### [#2242](https://github.com/core-ds/core-components/pull/2242)

##### InternationalPhoneInput, NavigationBarPrivate, InputAutocomplete, KeyboardFocusable, SegmentedControl, DateRangeInput, FileUploadItem, IntlPhoneInput, SelectWithTags, ConfirmationV1, DateTimeInput, CalendarRange, ActionButton, ProductCover, AmountInput, Confirmation, RadioGroup, FilterTag, IconView, PureCell, Calendar, Carousel, Checkbox, Skeleton, Textarea, Gallery, Popover, Spinner, Button, Portal, Select, Shared, Switch, Input, Plate, Radio, Steps, Toast, Link, Tabs, Tag, Mq

- Апдейт версий пакета @alfalab/hooks

#### Обновлены зависимости

- @alfalab/core-components-portal@5.0.2
- @alfalab/core-components-shared@2.2.1

## 8.0.4

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.0

## 8.0.3

### Patch Changes

<sup><time>06.03.2026</time></sup>

#### [#2102](https://github.com/core-ds/core-components/pull/2102)

##### Vars

- Удален файл `no-typography-index.css`

- Обновлены зависимости
    - @alfalab/core-components-shared@2.1.1

## 8.0.2

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-shared@2.1.0

## 8.0.1

### Patch Changes

<sup><time>05.02.2026</time></sup>

#### [#2047](https://github.com/core-ds/core-components/pull/2047)

- Корректная версия `alfasans`-пакетов в `package.json`

- Обновлены зависимости
    - @alfalab/core-components-portal@5.0.1
    - @alfalab/core-components-shared@2.0.1
    - @alfalab/core-components-stack@7.0.1

## 8.0.0

### Major Changes

<sup><time>04.02.2026</time></sup>

#### [#1638](https://github.com/core-ds/core-components/pull/1638)

##### Button

- Удален `view=link` и `view=ghost`, которые были помечены как `deprecated` в `core-components@45.x.x`
- Удален `view=filled`, который был помечен как `deprecated` в `core-components@21.x.x`
- Удалены буквенные размеры компонента, которые были отмечены как `deprecated` в `core-components@44.x.x` (замените `xxs, xs, s, m, l, xl` на `32, 40, 48, 56, 64, 72` соответственно)

<sup><time>04.02.2026</time></sup>

#### [#1851](https://github.com/core-ds/core-components/pull/1851)

##### PortalContext

- Удалён глобальный провайдер `PortalContext`, используйте вместо него актуальный пакет `@alfalab/core-components-config` ([инструкция](?path=/docs/portal--docs))

<sup><time>04.02.2026</time></sup>

#### [#1620](https://github.com/core-ds/core-components/pull/1620)

##### Shared

- Импорты browser и os утилит заменены с компаунд на атомарные

<sup><time>04.02.2026</time></sup>

#### [#1989](https://github.com/core-ds/core-components/pull/1989)

- Добавлен вариант пакета со шрифтом `Alfa Interface Sans`

### Patch Changes

<sup><time>04.02.2026</time></sup>

#### [#1898](https://github.com/core-ds/core-components/pull/1898)

- Добавлена поддержка `React@19.0.0`

<sup><time>04.02.2026</time></sup>

#### [#1899](https://github.com/core-ds/core-components/pull/1899)

- Обновление типов `types/react-transition-group`

- Обновлены зависимости
    - @alfalab/core-components-portal@5.0.0
    - @alfalab/core-components-stack-context@1.0.1
    - @alfalab/core-components-shared@2.0.0
    - @alfalab/core-components-stack@7.0.0

## 7.1.1

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-shared@1.1.1
    - @alfalab/core-components-portal@4.0.2

## 7.1.0

### Minor Changes

<sup><time>26.08.2025</time></sup>

#### [#1830](https://github.com/core-ds/core-components/pull/1830)

- Добавлен проп `arrowToEdgeMinDistance` для задания минимального расстояние стрелки до края поповера

### Patch Changes

<sup><time>26.08.2025</time></sup>

#### [#1821](https://github.com/core-ds/core-components/pull/1821)

- При использовании пропса `availableHeight` максимальная высота задается на корректный контейнер

- Обновлены зависимости
    - @alfalab/core-components-shared@1.1.0
    - @alfalab/core-components-portal@4.0.1

## 7.0.0

### Major Changes

<sup><time>05.08.2025</time></sup>

#### [#1611](https://github.com/core-ds/core-components/pull/1611)

Обновлена сборка.

Добавлены пропущенные зависимости.

Синхронизированы версии зависимостей.

<sup><time>05.08.2025</time></sup>

#### [#1611](https://github.com/core-ds/core-components/pull/1611)

- Пакет `@alfalab/stack-context` перенесен в `@alfalab/core-components-stack-context`. При обновлении необходимо заменить `as-is`.

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-portal@4.0.0
    - @alfalab/core-components-shared@1.0.0
    - @alfalab/core-components-stack@6.0.0
    - @alfalab/core-components-stack-context@1.0.0

## 6.4.0

### Minor Changes

<sup><time>22.07.2025</time></sup>

### [#1784](https://github.com/core-ds/core-components/pull/1784)

- Добавлена возможность указать DOM элемент в качестве контейнера для пропса `availableHeight`
- Добавлен проп `scrollableContentClassName`

## 6.3.11

### Patch Changes

- Обновлены зависимости
    - portal@3.3.10

## 6.3.10

### Patch Changes

- Обновлены зависимости
    - portal@3.3.9

## 6.3.9

### Patch Changes

- Обновлены зависимости
    - portal@3.3.8

## 6.3.8

### Patch Changes

- Обновлены зависимости
    - portal@3.3.7

## 6.3.7

### Patch Changes

- Обновлены зависимости
    - portal@3.3.6

## 6.3.6

### Patch Changes

<sup><time>09.01.2025</time></sup>

### [#1461](https://github.com/core-ds/core-components/pull/1461)

- Обновление зависимостей

## 6.3.5

### Patch Changes

<sup><time>26.12.2024</time></sup>

### [#1509](https://github.com/core-ds/core-components/pull/1509)

- Добавлено "sideEffects": false, чтобы бандлер лучше делал тришейк.

<sup><time>26.12.2024</time></sup>

### [#1502](https://github.com/core-ds/core-components/pull/1502)

- Апдейт версий пакетов (в них починена сборка esm-версии): @alfalab/data, @alfalab/hooks, @alfalab/utils

- Обновлены зависимости
    - portal@3.3.5

## 6.3.4

### Patch Changes

<sup><time>13.12.2024</time></sup>

### [#1478](https://github.com/core-ds/core-components/pull/1478)

- Вендор classnames обновлён 2.3.1 -> 2.5.1

- Обновлены зависимости
    - stack@5.0.1

## 6.3.3

### Patch Changes

- Обновлены зависимости
    - portal@3.3.4

## 6.3.2

### Patch Changes

- Обновлены зависимости
    - portal@3.3.3

## 6.3.1

### Patch Changes

<sup><time>13.09.2024</time></sup>

### [#1369](https://github.com/core-ds/core-components/pull/1369)

- Заменили числовые значения скругления на переменные

- Обновлены зависимости
    - portal@3.3.2

## 6.3.0

### Minor Changes

<sup><time>10.09.2024</time></sup>

### [#1347](https://github.com/core-ds/core-components/pull/1347)

- Добавлена сборка moderncssm (ES2020, esm, сырые css-модули, отключен импорт базовых токенов)

## 6.2.5

### Patch Changes

- Обновлены зависимости
    - portal@3.3.1

## 6.2.4

### Patch Changes

<sup><time>28.06.2024</time></sup>

### [#1207](https://github.com/core-ds/core-components/pull/1207)

- При взаимодействии нескольких компонентов-модулей, которые включают в себя core-components, React Context создает несколько экземпляров, что приводит к потере z-index. Для решения этой проблемы контекст компонента `Stack` вынесен в глобальную библиотеку.

- Обновлены зависимости
    - stack@5.0.0

## 6.2.3

### Patch Changes

- Обновлены зависимости
    - portal@3.3.0

## 6.2.2

### Patch Changes

<sup><time>14.06.2024</time></sup>

### [#1235](https://github.com/core-ds/core-components/pull/1235)

- Добавлен параметр displayName для корректного отображения компонентов в React Devtools

- Обновлены зависимости
    - portal@3.2.1

## 6.2.1

### Patch Changes

### [#1010](https://github.com/core-ds/core-components/pull/1010)

- Исправлена позиция стрелки поповера в случаях, когда anchorElement более чем в два раз выше или шире самого поповера и position заканчивается на -start или -end

## 6.2.0

### Minor Changes

### [#977](https://github.com/core-ds/core-components/pull/977)

- В компонентах Backdrop, BaseModal, BottomSheet, Modal, NavigationBar, Popover, Select, SelectWithTags, SidePanel, ToastPlate и Tooltip цветовые токены изменены на новые (синхронизация и обновление цветовых токенов в рамках перевода их значений на базовую палитру)

### Patch Changes

### [#959](https://github.com/core-ds/core-components/pull/959)

- Исправлена ошибка, из-за которой не работал повторный вызов функции обновления позиции поповера (проп update).
- anchorElement переданный через проп теперь сохраняется в useLayoutEffect. Это позволяет предотвратить неверное позиционирование поповера на первый рендер

## 6.1.0

### Minor Changes

### [#713](https://github.com/core-ds/core-components/pull/713)

- Теперь каждый пакет публикуется с исходниками

### Patch Changes

- Обновлены зависимости
    - portal@3.2.0
    - stack@4.1.0

## 6.0.9

### Patch Changes

### [#766](https://github.com/core-ds/core-components/pull/766)

- Удален скрипт отправки статистики (send-stats)

- Обновлены зависимости
    - portal@3.1.5

## 6.0.8

### Patch Changes

### [#588](https://github.com/core-ds/core-components/pull/588)

- Добавлен \_\_esModule в cjs экспорт

- Обновлены зависимости
    - portal@3.1.4
    - stack@4.0.4

## 6.0.7

### Patch Changes

### [#526](https://github.com/core-ds/core-components/pull/526)

- В зависимости добавлена библиотека tslib

- Обновлены зависимости
    - portal@3.1.3
    - stack@4.0.3

## 6.0.6

### Patch Changes

### [#470](https://github.com/core-ds/core-components/pull/470)

- Обновлена версия react-transition-group

## 6.0.5

### Patch Changes

### [#418](https://github.com/core-ds/core-components/pull/418)

- Исправлена проблема с default-импортом в cjs форматах

- Обновлены зависимости
    - portal@3.1.2
    - stack@4.0.2

## 6.0.4

### Patch Changes

- Обновлены зависимости
    - portal@3.1.1

## 6.0.3

### Patch Changes

### [#326](https://github.com/core-ds/core-components/pull/326)

- Исправлены прыжки поповера в react 18

## 6.0.2

### Patch Changes

- Обновлены зависимости
    - portal@3.1.0

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [6.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@6.0.0...@alfalab/core-components-popover@6.0.1) (2022-08-19)

**Note:** Version bump only for package @alfalab/core-components-popover

# [6.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@5.8.1...@alfalab/core-components-popover@6.0.0) (2022-08-17)

### Features

- removed dist directory in published packages ([#200](https://github.com/core-ds/core-components/issues/200)) ([8af8fee](https://github.com/core-ds/core-components/commit/8af8fee53ca0bd19fa2d1ca1422e0df23096e2c8))

### BREAKING CHANGES

- Изменена директория расположения индексных файлов в опубликованных пакетах (удалена
  директория dist)

## [5.8.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@5.8.0...@alfalab/core-components-popover@5.8.1) (2022-08-17)

### Bug Fixes

- returned dist directory ([#199](https://github.com/core-ds/core-components/issues/199)) ([fabc15e](https://github.com/core-ds/core-components/commit/fabc15effa1457ca65ec7238206f1b1fc2a2a613))

# [5.8.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@5.7.5...@alfalab/core-components-popover@5.8.0) (2022-08-04)

### Features

- react 18 support ([#159](https://github.com/core-ds/core-components/issues/159)) ([2e6693c](https://github.com/core-ds/core-components/commit/2e6693c62f534e333aadb7d3fff4ffd78ac84c63))

## [5.7.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@5.7.4...@alfalab/core-components-popover@5.7.5) (2022-07-18)

**Note:** Version bump only for package @alfalab/core-components-popover

## [5.7.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@5.7.3...@alfalab/core-components-popover@5.7.4) (2022-07-15)

### Bug Fixes

- bump packages version ([#153](https://github.com/core-ds/core-components/issues/153)) ([fd3e082](https://github.com/core-ds/core-components/commit/fd3e08205672129cdce04e1000c673f2cd9c10da))

## [5.7.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@5.7.2...@alfalab/core-components-popover@5.7.3) (2022-07-14)

**Note:** Version bump only for package @alfalab/core-components-popover

## [5.7.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@5.7.1...@alfalab/core-components-popover@5.7.2) (2022-07-11)

### Bug Fixes

- fixed 'window is not defined' error ([#126](https://github.com/core-ds/core-components/issues/126)) ([f4e9ca5](https://github.com/core-ds/core-components/commit/f4e9ca54ed52fb328d21c85b7efa8176a90dcb6e))

## [5.7.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@5.7.0...@alfalab/core-components-popover@5.7.1) (2022-07-01)

### Performance Improvements

- refuse to use a resize-observer polyfill if it is not needed ([#120](https://github.com/core-ds/core-components/issues/120)) ([f2abcb2](https://github.com/core-ds/core-components/commit/f2abcb2888dd5906b345f5fc64b1624eef56ac13))

# [5.7.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@5.6.3...@alfalab/core-components-popover@5.7.0) (2022-06-28)

### Features

- circumflexus retrieval ([#57](https://github.com/core-ds/core-components/issues/57)) ([3820da8](https://github.com/core-ds/core-components/commit/3820da818bcdcbee6904c648b3e29c3c828fe202))

## [5.6.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@5.6.0...@alfalab/core-components-popover@5.6.1) (2022-02-15)

### Bug Fixes

- **gallery:** update header button's tooltip position ([#979](https://github.com/core-ds/core-components/issues/979)) ([8e2acfc](https://github.com/core-ds/core-components/commit/8e2acfcb772cf4d8051c185a3f1caaaf507b5bc9))

# [5.6.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@5.5.0...@alfalab/core-components-popover@5.6.0) (2021-12-01)

### Features

- **popover:** add availableHieght prop, update related snapshots ([43b4ebd](https://github.com/core-ds/core-components/commit/43b4ebd6ba092f22d0dfc845f3f0113b390317dc)), closes [#758](https://github.com/core-ds/core-components/issues/758)

# [5.5.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@5.4.0...@alfalab/core-components-popover@5.5.0) (2021-09-14)

### Features

- **popover:** add useAnchorWidth prop ([#826](https://github.com/core-ds/core-components/issues/826)) ([8df55c4](https://github.com/core-ds/core-components/commit/8df55c4c496467c363c5c09c14d1bd08a9709ebf)), closes [#787](https://github.com/core-ds/core-components/issues/787)

# [5.4.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@5.3.0...@alfalab/core-components-popover@5.4.0) (2021-09-06)

### Features

- **tooltip:** update shadow and arrow size/position ([2d40988](https://github.com/core-ds/core-components/commit/2d40988f3c376c51907aa8a4845ba25c7c43a2f4))

# [5.3.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@5.2.0...@alfalab/core-components-popover@5.3.0) (2021-08-23)

### Features

- **tooltip:** add TooltipResponsive, add `fallbackPlacements` prop ([#780](https://github.com/core-ds/core-components/issues/780)) ([61d780c](https://github.com/core-ds/core-components/commit/61d780c750bd9c0331d275f1b12b0512bb3d2049))

# [5.2.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@5.1.0...@alfalab/core-components-popover@5.2.0) (2021-08-04)

### Features

- add mods colors ([#770](https://github.com/core-ds/core-components/issues/770)) ([fe985f4](https://github.com/core-ds/core-components/commit/fe985f467b4d47a5152e168d2ab3846872d1a574))

# [5.1.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@5.0.1...@alfalab/core-components-popover@5.1.0) (2021-07-19)

### Features

- **tooltip:** add target ref property ([#755](https://github.com/core-ds/core-components/issues/755)) ([9aa962d](https://github.com/core-ds/core-components/commit/9aa962d8b280e8d6af8ac4324a78b4bdebbfc536))

## [5.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@5.0.0...@alfalab/core-components-popover@5.0.1) (2021-07-09)

**Note:** Version bump only for package @alfalab/core-components-popover

# [5.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@4.0.0...@alfalab/core-components-popover@5.0.0) (2021-07-08)

### Features

- upgrade storybook ([#696](https://github.com/core-ds/core-components/issues/696))

# [4.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@3.0.7...@alfalab/core-components-popover@4.0.0) (2021-04-26)

### Features

- **stack:** add new component ([#612](https://github.com/core-ds/core-components/issues/612)) ([c520f91](https://github.com/core-ds/core-components/commit/c520f91cd22bb9e23fd2f428719865b4c7d5a2a6))

### BREAKING CHANGES

- **stack:** remove z-index, add stack component

- feat(modal): remove z-index, add stack component

remove z-index, add stack component

- **stack:** remove z-index, add stack component

- feat(notification-manager): remove z-index, add stack component

remove z-index, add stack component

- **stack:** remove z-index, add stack component

- feat(notification): remove z-index, add stack component

remove z-index, add stack component

- **stack:** remove z-index, add stack component

- feat(popover): remove z-index, add stack component

remove z-index, add stack component

- **stack:** remove z-index, add stack component

- feat(select): remove z-index, add stack component

remove z-index, add stack component

- **stack:** remove z-index, add stack component

- feat(toast): remove z-index, add stack component

remove z-index, add stack component

- **stack:** remove z-index, add stack component

- feat(tooltip): remove z-index, add stack component

remove z-index, add stack component

- **stack:** remove z-index, add stack component

- feat(stack): fix comment

- Revert "feat(modal): remove z-index, add stack component"

This reverts commit fcae901c6ec58311701cd491296a7b04016a9a65.

- feat(base-modal): remove z-index, add stack component

remove z-index, add stack component

- **stack:** remove z-index, add stack component

- test(file-upload-item): update snapshot

## [3.0.7](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@3.0.6...@alfalab/core-components-popover@3.0.7) (2021-04-26)

**Note:** Version bump only for package @alfalab/core-components-popover

## [3.0.6](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@3.0.4...@alfalab/core-components-popover@3.0.6) (2021-03-18)

### Bug Fixes

- one more sborka bug ([#579](https://github.com/core-ds/core-components/issues/579)) ([9fbe0be](https://github.com/core-ds/core-components/commit/9fbe0beca56ec5971de78b3f6cda25305b260efc))

## [3.0.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@3.0.2...@alfalab/core-components-popover@3.0.4) (2021-03-16)

### Bug Fixes

- border-radius in packages ([781749e](https://github.com/core-ds/core-components/commit/781749ef38aefd5a6707ac56d2e297dce9f3e073))

## [3.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@3.0.1...@alfalab/core-components-popover@3.0.2) (2021-03-14)

**Note:** Version bump only for package @alfalab/core-components-popover

## [3.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@3.0.0...@alfalab/core-components-popover@3.0.1) (2021-03-11)

### Bug Fixes

- **toast:** remove extra timer clearing ([#559](https://github.com/core-ds/core-components/issues/559)) ([ae5d811](https://github.com/core-ds/core-components/commit/ae5d81169d4db0427ae5baf0bffd784adee184ee))

# [3.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@2.0.3...@alfalab/core-components-popover@3.0.0) (2021-03-04)

### Features

- **popover:** change animation, add scale ([2e48a02](https://github.com/core-ds/core-components/commit/2e48a02a8f3f7ff9a6df48cf4e6337a8928f67c7))

### BREAKING CHANGES

- **popover:** Change html structure of popover component.

## [2.0.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@2.0.2...@alfalab/core-components-popover@2.0.3) (2021-03-03)

**Note:** Version bump only for package @alfalab/core-components-popover

## [2.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@2.0.1...@alfalab/core-components-popover@2.0.2) (2021-02-20)

**Note:** Version bump only for package @alfalab/core-components-popover

## [2.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-popover@2.0.0...@alfalab/core-components-popover@2.0.1) (2021-02-18)

### Bug Fixes

- update versions ([#525](https://github.com/core-ds/core-components/issues/525)) ([31b2e4c](https://github.com/core-ds/core-components/commit/31b2e4c92fde6e2b63a3391a4e053cd328e93e70))
