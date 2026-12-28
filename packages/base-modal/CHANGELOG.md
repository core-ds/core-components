# @alfalab/core-components-base-modal

## 7.2.4

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-backdrop@5.1.0

## 7.2.3

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.4.0
- @alfalab/core-components-portal@5.0.7

## 7.2.2

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.3.0
- @alfalab/core-components-portal@5.0.6

## 7.2.1

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.4
- @alfalab/core-components-portal@5.0.5

## 7.2.0

### Minor Changes

<sup><time>18.09.2026</time></sup>

#### [#2350](https://github.com/core-ds/core-components/pull/2350)

##### BaseModal

- Добавлен проп `scrollContainerFillsViewport` (по умолчанию `true`) — если scroll-контейнер (`scrollHandler`) не совпадает с внешней областью модалки и не заполняет вьюпорт, позволяет отключить сверку позиции модалки с границами экрана при расчёте подсветки хедера/футера.

## 7.1.8

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.3
- @alfalab/core-components-portal@5.0.4

## 7.1.7

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.2
- @alfalab/core-components-portal@5.0.3

## 7.1.6

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-portal@5.0.2
- @alfalab/core-components-shared@2.2.1

## 7.1.5

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.0

## 7.1.4

### Patch Changes

<sup><time>08.05.2026</time></sup>

#### [#2200](https://github.com/core-ds/core-components/pull/2200)

##### UniversalModal ,BaseModal

- Исправлена обработка явного `scrollLock={false}` в `BaseModal`: legacy-блокировка скролла применяется только когда `scrollLock` не передан.
- В `UniversalModal` блокировка скролла теперь управляется через `scrollLock={overlay}` вместо deprecated `disableBlockingScroll`.

## 7.1.3

### Patch Changes

<sup><time>15.04.2026</time></sup>

#### [#2159](https://github.com/core-ds/core-components/pull/2159)

##### BaseModal

- Исправлен проброс пропсов для backdrop

## 7.1.2

### Patch Changes

<sup><time>06.03.2026</time></sup>

#### [#2102](https://github.com/core-ds/core-components/pull/2102)

##### Vars

- Удален файл `no-typography-index.css`

- Обновлены зависимости
    - @alfalab/core-components-backdrop@5.0.2
    - @alfalab/core-components-shared@2.1.1

## 7.1.1

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-shared@2.1.0

## 7.1.0

### Minor Changes

<sup><time>13.02.2026</time></sup>

#### [#2067](https://github.com/core-ds/core-components/pull/2067)

##### BaseModal

- Расширено публичное api для методов `setHeaderHighlighted` и `setFooterHighlighted`

## 7.0.1

### Patch Changes

<sup><time>05.02.2026</time></sup>

#### [#2047](https://github.com/core-ds/core-components/pull/2047)

- Корректная версия `alfasans`-пакетов в `package.json`

- Обновлены зависимости
    - @alfalab/core-components-backdrop@5.0.1
    - @alfalab/core-components-global-store@4.0.1
    - @alfalab/core-components-portal@5.0.1
    - @alfalab/core-components-shared@2.0.1
    - @alfalab/core-components-stack@7.0.1

## 7.0.0

### Major Changes

<sup><time>04.02.2026</time></sup>

#### [#1638](https://github.com/core-ds/core-components/pull/1638)

##### Button

- Удален `view=link` и `view=ghost`, которые были помечены как `deprecated` в `core-components@45.x.x`
- Удален `view=filled`, который был помечен как `deprecated` в `core-components@21.x.x`
- Удалены буквенные размеры компонента, которые были отмечены как `deprecated` в `core-components@44.x.x` (замените `xxs, xs, s, m, l, xl` на `32, 40, 48, 56, 64, 72` соответственно)

<sup><time>04.02.2026</time></sup>

#### [#1635](https://github.com/core-ds/core-components/pull/1635)

##### BaseModal

- Удалён matches полифил для поддержки работы focusLock в ie 11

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
    - @alfalab/core-components-backdrop@5.0.0
    - @alfalab/core-components-shared@2.0.0
    - @alfalab/core-components-stack@7.0.0
    - @alfalab/core-components-global-store@4.0.0

## 6.1.0

### Minor Changes

<sup><time>30.12.2025</time></sup>

#### [#1983](https://github.com/core-ds/core-components/pull/1983)

##### BaseModal

- Добавили блокировку фонового скролла через `react-remove-scroll` для `BaseModal` (и компонентов на его базе).
- Добавили проп `scrollLock?: boolean` для управления блокировкой скролла (по умолчанию выключен).
- Пропсы `disableBlockingScroll` и `iOSLock` помечены как deprecated (оставлены для обратной совместимости).

##### BottomSheet

- Подключили блокировку фонового скролла (через `BaseModal` / `react-remove-scroll`).
- Добавили проп `scrollLock?: boolean` (по умолчанию включён), `disableBlockingScroll` и `iOSLock` помечены как deprecated.

## 6.0.2

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-shared@1.1.1
    - @alfalab/core-components-portal@4.0.2

## 6.0.1

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-shared@1.1.0
    - @alfalab/core-components-portal@4.0.1

## 6.0.0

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
    - @alfalab/core-components-backdrop@4.0.0
    - @alfalab/core-components-global-store@3.0.0
    - @alfalab/core-components-portal@4.0.0
    - @alfalab/core-components-shared@1.0.0
    - @alfalab/core-components-stack@6.0.0
    - @alfalab/core-components-stack-context@1.0.0

## 5.9.4

### Patch Changes

- Обновлены зависимости
    - shared@0.18.0
    - portal@3.3.10

## 5.9.3

### Patch Changes

<sup><time>30.05.2025</time></sup>

### [#1614](https://github.com/core-ds/core-components/pull/1614)

- Исправлен тип `TransitionProps` на `CSSTransitionProps` в `base-modal`

## 5.9.2

### Patch Changes

- Обновлены зависимости
    - shared@0.17.1
    - portal@3.3.9

## 5.9.1

### Patch Changes

- Обновлены зависимости
    - shared@0.17.0
    - portal@3.3.8

## 5.9.0

### Minor Changes

<sup><time>19.02.2025</time></sup>

### [#1428](https://github.com/core-ds/core-components/pull/1428)

- Добавлен пропс `contentElementRef` для контентной области
- Добавлен обработчик события `onWheel`

### Patch Changes

- Обновлены зависимости
    - shared@0.16.0
    - portal@3.3.7

## 5.8.10

### Patch Changes

<sup><time>11.02.2025</time></sup>

### [#1570](https://github.com/core-ds/core-components/pull/1570)

- Исправление работы safe-area

## 5.8.9

### Patch Changes

- Обновлены зависимости
    - shared@0.15.0
    - portal@3.3.6

## 5.8.8

### Patch Changes

<sup><time>09.01.2025</time></sup>

### [#1461](https://github.com/core-ds/core-components/pull/1461)

- Обновление зависимостей

- Обновлены зависимости
    - backdrop@3.4.5

## 5.8.7

### Patch Changes

- Обновлены зависимости
    - backdrop@3.4.4
    - portal@3.3.5
    - shared@0.14.1

## 5.8.6

### Patch Changes

<sup><time>13.12.2024</time></sup>

### [#1478](https://github.com/core-ds/core-components/pull/1478)

- Вендор classnames обновлён 2.3.1 -> 2.5.1

- Обновлены зависимости
    - backdrop@3.4.3
    - stack@5.0.1

## 5.8.5

### Patch Changes

<sup><time>10.12.2024</time></sup>

### [#1480](https://github.com/core-ds/core-components/pull/1480)

- Добавлено sideEffects: false

- Обновлены зависимости
    - backdrop@3.4.2

## 5.8.4

### Patch Changes

- Обновлены зависимости
    - shared@0.14.0
    - portal@3.3.4

## 5.8.3

### Patch Changes

<sup><time>02.11.2024</time></sup>

### [#1434](https://github.com/core-ds/core-components/pull/1434)

- Решает проблему, когда скролл не разблокируется при закрытии модального окна при помощи свойства open={false}

## 5.8.2

### Patch Changes

- Обновлены зависимости
    - shared@0.13.0
    - portal@3.3.3

## 5.8.1

### Patch Changes

<sup><time>13.09.2024</time></sup>

### [#1370](https://github.com/core-ds/core-components/pull/1370)

- Заменили числовые значения на переменные отступов

- Обновлены зависимости
    - backdrop@3.4.1
    - shared@0.12.1
    - portal@3.3.2

## 5.8.0

### Minor Changes

<sup><time>10.09.2024</time></sup>

### [#1347](https://github.com/core-ds/core-components/pull/1347)

- Добавлена сборка moderncssm (ES2020, esm, сырые css-модули, отключен импорт базовых токенов)

### Patch Changes

- Обновлены зависимости
    - backdrop@3.4.0

## 5.7.11

### Patch Changes

- Обновлены зависимости
    - backdrop@3.3.0

## 5.7.10

### Patch Changes

- Обновлены зависимости
    - shared@0.12.0
    - portal@3.3.1

## 5.7.9

### Patch Changes

<sup><time>28.06.2024</time></sup>

### [#1207](https://github.com/core-ds/core-components/pull/1207)

- При взаимодействии нескольких компонентов-модулей, которые включают в себя core-components, React Context создает несколько экземпляров, что приводит к потере z-index. Для решения этой проблемы контекст компонента `Stack` вынесен в глобальную библиотеку.

- Обновлены зависимости
    - stack@5.0.0

## 5.7.8

### Patch Changes

- Обновлены зависимости
    - portal@3.3.0
    - shared@0.11.0

## 5.7.7

### Patch Changes

<sup><time>27.06.2024</time></sup>

### [#1262](https://github.com/core-ds/core-components/pull/1262)

- В некоторых кейсах на iOS не блокируется прокрутка при открытом `bottom-sheet`. Добавлен пропс для обработки таких случаев.

## 5.7.6

### Patch Changes

<sup><time>14.06.2024</time></sup>

### [#1235](https://github.com/core-ds/core-components/pull/1235)

- Добавлен параметр displayName для корректного отображения компонентов в React Devtools

- Обновлены зависимости
    - portal@3.2.1

## 5.7.5

### Patch Changes

- Обновлены зависимости
    - shared@0.10.0

## 5.7.4

### Patch Changes

<sup><time>24.05.2024</time></sup>

### [#1216](https://github.com/core-ds/core-components/pull/1216)

- Исправлено поведение фокуса внутри модального окна

<sup><time>24.05.2024</time></sup>

### [#1178](https://github.com/core-ds/core-components/pull/1178)

- При открытии модальных окон в iOS, если браузерный navbar был сжат, то в модалке сохранится возможность взаимодействия со скролом. Текущее поведение исправлено, чтобы воспользоваться, нужно передать пропс iOSLock.

<sup><time>24.05.2024</time></sup>

### [#1210](https://github.com/core-ds/core-components/pull/1210)

- Изменены типы принимаемых компонентов

## 5.7.3

### Patch Changes

<sup><time>15.05.2024</time></sup>

### [#1195](https://github.com/core-ds/core-components/pull/1195)

- Обновлена зависимость react-focus-lock

## 5.7.2

### Patch Changes

- Обновлены зависимости
    - shared@0.9.1

## 5.7.1

### Patch Changes

- Обновлены зависимости
    - shared@0.9.0

## 5.7.0

### Minor Changes

### [#977](https://github.com/core-ds/core-components/pull/977)

- В компонентах Backdrop, BaseModal, BottomSheet, Modal, NavigationBar, Popover, Select, SelectWithTags, SidePanel, ToastPlate и Tooltip цветовые токены изменены на новые (синхронизация и обновление цветовых токенов в рамках перевода их значений на базовую палитру)

### Patch Changes

### [#991](https://github.com/core-ds/core-components/pull/991)

- Исправлена проблема, из-за которой появлялся warning: "findDOMNode is deprecated"

- Обновлены зависимости
    - backdrop@3.2.0

## 5.6.0

### Minor Changes

### [#933](https://github.com/core-ds/core-components/pull/933)

- Добавлен проп wrapperProps

### Patch Changes

- Обновлены зависимости
    - shared@0.8.0

## 5.5.0

### Minor Changes

### [#940](https://github.com/core-ds/core-components/pull/940)

- getScrollbarSize перенесена в shared

### Patch Changes

- Обновлены зависимости
    - shared@0.7.0

## 5.4.1

### Patch Changes

### [#880](https://github.com/core-ds/core-components/pull/880)

- Убран "bounce effect" в safari при скролле контента

## 5.4.0

### Minor Changes

### [#791](https://github.com/core-ds/core-components/pull/791)

- Добавлен проп contentProps, componentDivProps

## 5.3.0

### Minor Changes

### [#713](https://github.com/core-ds/core-components/pull/713)

- Теперь каждый пакет публикуется с исходниками

### Patch Changes

- Обновлены зависимости
    - backdrop@3.1.0
    - global-store@2.1.0
    - portal@3.2.0
    - stack@4.1.0

## 5.2.1

### Patch Changes

### [#766](https://github.com/core-ds/core-components/pull/766)

- Удален скрипт отправки статистики (send-stats)

- Обновлены зависимости
    - backdrop@3.0.7
    - portal@3.1.5

## 5.2.0

### Minor Changes

### [#745](https://github.com/core-ds/core-components/pull/745)

- Добавлен usePortal проп

## 5.1.3

### Patch Changes

- Обновлены зависимости
    - backdrop@3.0.6

## 5.1.2

### Patch Changes

### [#588](https://github.com/core-ds/core-components/pull/588)

- Добавлен \_\_esModule в cjs экспорт

- Обновлены зависимости
    - backdrop@3.0.5
    - global-store@2.0.4
    - portal@3.1.4
    - stack@4.0.4

## 5.1.1

### Patch Changes

### [#540](https://github.com/core-ds/core-components/pull/540)

- Изменена нода с overflow: auto в SidePanelMobile

## 5.1.0

### Minor Changes

### [#494](https://github.com/core-ds/core-components/pull/494)

- В ModalContext у base-modal добавлен ref на div-обертку модальных окон
- У компонентов Modal, SidePanel и BottomSheet обновлён компонент заголовка и изменены основные отступы<br />

## 5.0.10

### Patch Changes

### [#526](https://github.com/core-ds/core-components/pull/526)

- В зависимости добавлена библиотека tslib

- Обновлены зависимости
    - backdrop@3.0.4
    - portal@3.1.3
    - stack@4.0.3

## 5.0.9

### Patch Changes

### [#523](https://github.com/core-ds/core-components/pull/523)

- Обновлена зависимость react-focus-lock

## 5.0.8

### Patch Changes

### [#470](https://github.com/core-ds/core-components/pull/470)

- Обновлена версия react-transition-group

- Обновлены зависимости
    - backdrop@3.0.3

## 5.0.7

### Patch Changes

### [#418](https://github.com/core-ds/core-components/pull/418)

- Исправлена проблема с default-импортом в cjs форматах

- Обновлены зависимости
    - backdrop@3.0.2
    - global-store@2.0.3
    - portal@3.1.2
    - stack@4.0.2

## 5.0.6

### Patch Changes

- Обновлены зависимости
    - portal@3.1.1

## 5.0.5

### Patch Changes

- Обновлены зависимости
    - global-store@2.0.2

## 5.0.4

### Patch Changes

### [#306](https://github.com/core-ds/core-components/pull/306)

- В portal добавлен проп immediateMount, с помощью которого можно мгновенно отрендерить дочерние элементы через портал.
- В base-modal исправлена проблема с доступом к ref-ам контента, который рендерился через portal.<br />

* Обновлены зависимости
    - portal@3.1.0

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [5.0.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@5.0.2...@alfalab/core-components-base-modal@5.0.3) (2022-09-13)

### Bug Fixes

- **base-modal:** fixed scroll to top issues ([#224](https://github.com/core-ds/core-components/issues/224)) ([2e3fdd2](https://github.com/core-ds/core-components/commit/2e3fdd22a4af2b043c428a3ad800b82ac4166d5d))
- **base-modal:** fixed ssr error in element matches polyfill ([#257](https://github.com/core-ds/core-components/issues/257)) ([a6e05b1](https://github.com/core-ds/core-components/commit/a6e05b15ed4aabea7ffea0566d7fb121d72b8729))

## [5.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@5.0.1...@alfalab/core-components-base-modal@5.0.2) (2022-09-12)

### Bug Fixes

- **base-modal:** Added element matches polyfill for IE11 ([#245](https://github.com/core-ds/core-components/issues/245)) ([cb95740](https://github.com/core-ds/core-components/commit/cb95740b931ec48d2f92a2cb64a148400b6cb135))

## [5.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@5.0.0...@alfalab/core-components-base-modal@5.0.1) (2022-08-19)

**Note:** Version bump only for package @alfalab/core-components-base-modal

# [5.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@4.3.1...@alfalab/core-components-base-modal@5.0.0) (2022-08-17)

### Features

- removed dist directory in published packages ([#200](https://github.com/core-ds/core-components/issues/200)) ([8af8fee](https://github.com/core-ds/core-components/commit/8af8fee53ca0bd19fa2d1ca1422e0df23096e2c8))

### BREAKING CHANGES

- Изменена директория расположения индексных файлов в опубликованных пакетах (удалена
  директория dist)

## [4.3.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@4.3.0...@alfalab/core-components-base-modal@4.3.1) (2022-08-17)

### Bug Fixes

- returned dist directory ([#199](https://github.com/core-ds/core-components/issues/199)) ([fabc15e](https://github.com/core-ds/core-components/commit/fabc15effa1457ca65ec7238206f1b1fc2a2a613))

# [4.3.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@4.2.2...@alfalab/core-components-base-modal@4.3.0) (2022-08-04)

### Features

- react 18 support ([#159](https://github.com/core-ds/core-components/issues/159)) ([2e6693c](https://github.com/core-ds/core-components/commit/2e6693c62f534e333aadb7d3fff4ffd78ac84c63))

## [4.2.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@4.2.1...@alfalab/core-components-base-modal@4.2.2) (2022-07-25)

### Bug Fixes

- **base-modal:** fixed click on scrollbar bug ([#165](https://github.com/core-ds/core-components/issues/165)) ([c9df897](https://github.com/core-ds/core-components/commit/c9df8977a6f2e30d753a1f825bb6bad061179a6e))

## [4.2.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@4.2.0...@alfalab/core-components-base-modal@4.2.1) (2022-07-18)

**Note:** Version bump only for package @alfalab/core-components-base-modal

# [4.2.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@4.1.5...@alfalab/core-components-base-modal@4.2.0) (2022-07-15)

### Features

- **bottom-sheet:** add props for disable blocking scroll and modal wrapper classname ([#147](https://github.com/core-ds/core-components/issues/147)) ([a873c20](https://github.com/core-ds/core-components/commit/a873c2035d4885c1b8e5ffae02ce75c4826d1e71))

## [4.1.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@4.1.4...@alfalab/core-components-base-modal@4.1.5) (2022-07-15)

### Bug Fixes

- bump packages version ([#153](https://github.com/core-ds/core-components/issues/153)) ([fd3e082](https://github.com/core-ds/core-components/commit/fd3e08205672129cdce04e1000c673f2cd9c10da))

## [4.1.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@4.1.3...@alfalab/core-components-base-modal@4.1.4) (2022-07-14)

### Bug Fixes

- **base-modal:** fix overflow hidden bug ([#128](https://github.com/core-ds/core-components/issues/128)) ([eb953b9](https://github.com/core-ds/core-components/commit/eb953b9866dae8c28bf8265d6884cdf1544ae63c))

## [4.1.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@4.1.2...@alfalab/core-components-base-modal@4.1.3) (2022-07-11)

### Bug Fixes

- **base-modal:** fix using resize observer ([#136](https://github.com/core-ds/core-components/issues/136)) ([cb8f03c](https://github.com/core-ds/core-components/commit/cb8f03ca55394316189d1d4529ee3fdb691538d9))
- fixed 'window is not defined' error ([#126](https://github.com/core-ds/core-components/issues/126)) ([f4e9ca5](https://github.com/core-ds/core-components/commit/f4e9ca54ed52fb328d21c85b7efa8176a90dcb6e))

## [4.1.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@4.1.1...@alfalab/core-components-base-modal@4.1.2) (2022-07-01)

### Performance Improvements

- refuse to use a resize-observer polyfill if it is not needed ([#120](https://github.com/core-ds/core-components/issues/120)) ([f2abcb2](https://github.com/core-ds/core-components/commit/f2abcb2888dd5906b345f5fc64b1624eef56ac13))

## [4.1.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@4.1.0...@alfalab/core-components-base-modal@4.1.1) (2022-06-30)

### Bug Fixes

- **base-modal:** fixed outside modal click ([#115](https://github.com/core-ds/core-components/issues/115)) ([6a08f72](https://github.com/core-ds/core-components/commit/6a08f726521dcd9a310b0e06345950429eac246a))

# [4.1.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@4.0.2...@alfalab/core-components-base-modal@4.1.0) (2022-06-28)

### Features

- circumflexus retrieval ([#57](https://github.com/core-ds/core-components/issues/57)) ([3820da8](https://github.com/core-ds/core-components/commit/3820da818bcdcbee6904c648b3e29c3c828fe202))

# [4.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@3.2.0...@alfalab/core-components-base-modal@4.0.0) (2022-03-24)

### Features

- **bottom-sheet:** update-bottom-sheet ([#1025](https://github.com/core-ds/core-components/issues/1025)) ([26fa9aa](https://github.com/core-ds/core-components/commit/26fa9aab68bebf0f7093a38bc0f18a9b596ccf37)), closes [#1032](https://github.com/core-ds/core-components/issues/1032)

### BREAKING CHANGES

- **bottom-sheet:** Большое обновление стилей, множество дополнительных настроек

# [3.2.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@3.1.0...@alfalab/core-components-base-modal@3.2.0) (2022-03-01)

### Features

- **base-modal:** add component ref for base modal ([#1008](https://github.com/core-ds/core-components/issues/1008)) ([fb13dbd](https://github.com/core-ds/core-components/commit/fb13dbdf6352b10b80a74fa87edfcb1f54b76d5a))
- Исправить импорты в сторях. ([#998](https://github.com/core-ds/core-components/issues/998)) ([e6a654a](https://github.com/core-ds/core-components/commit/e6a654a0599451c7d149484cb61d8067eed083b7))

# [3.1.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@3.0.2...@alfalab/core-components-base-modal@3.1.0) (2022-01-17)

### Features

- **base-modal:** extract modal store to global ([#943](https://github.com/core-ds/core-components/issues/943)) ([9587f17](https://github.com/core-ds/core-components/commit/9587f1773bb690ac6696077509d4a519aa109198))

## [3.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@3.0.1...@alfalab/core-components-base-modal@3.0.2) (2021-09-14)

### Bug Fixes

- **base-modal:** modal scroll ([#820](https://github.com/core-ds/core-components/issues/820)) ([1b2d94a](https://github.com/core-ds/core-components/commit/1b2d94ad45e04145bf1292d749ae2028702dc622))

## [3.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@3.0.0...@alfalab/core-components-base-modal@3.0.1) (2021-07-09)

**Note:** Version bump only for package @alfalab/core-components-base-modal

# [3.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@2.1.1...@alfalab/core-components-base-modal@3.0.0) (2021-07-08)

### Features

- upgrade storybook ([#696](https://github.com/core-ds/core-components/issues/696))

## [2.1.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@2.1.0...@alfalab/core-components-base-modal@2.1.1) (2021-07-02)

### Bug Fixes

- **base-modal:** resubscribe observer when content node changed ([2fef06e](https://github.com/core-ds/core-components/commit/2fef06eea01354f58663a5f4470606123d31f9d4))

# [2.1.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@2.0.2...@alfalab/core-components-base-modal@2.1.0) (2021-06-28)

### Bug Fixes

- **base-modal:** fix has scroll bug ([#712](https://github.com/core-ds/core-components/issues/712)) ([a6749a1](https://github.com/core-ds/core-components/commit/a6749a149d511b28cc59aaec188d59c380c64243))

### Features

- **bottom-sheet:** new component (PDS-228) ([#645](https://github.com/core-ds/core-components/issues/645)) ([1f7391d](https://github.com/core-ds/core-components/commit/1f7391df16a270d8a3a28b8ebaf98d0ed0928bc8)), closes [#642](https://github.com/core-ds/core-components/issues/642) [#642](https://github.com/core-ds/core-components/issues/642) [#646](https://github.com/core-ds/core-components/issues/646) [#646](https://github.com/core-ds/core-components/issues/646) [#634](https://github.com/core-ds/core-components/issues/634) [#635](https://github.com/core-ds/core-components/issues/635) [#634](https://github.com/core-ds/core-components/issues/634) [#635](https://github.com/core-ds/core-components/issues/635) [#648](https://github.com/core-ds/core-components/issues/648) [#647](https://github.com/core-ds/core-components/issues/647) [#630](https://github.com/core-ds/core-components/issues/630) [#648](https://github.com/core-ds/core-components/issues/648) [#630](https://github.com/core-ds/core-components/issues/630) [#669](https://github.com/core-ds/core-components/issues/669)

## [2.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@2.0.1...@alfalab/core-components-base-modal@2.0.2) (2021-05-28)

### Bug Fixes

- **base-modal:** restore body styles on unmount ([#671](https://github.com/core-ds/core-components/issues/671)) ([963a6b1](https://github.com/core-ds/core-components/commit/963a6b18b13924a09cda672a662d0b402d00e75b))

## [2.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@2.0.0...@alfalab/core-components-base-modal@2.0.1) (2021-05-25)

### Bug Fixes

- **modal:** fix styles ([#665](https://github.com/core-ds/core-components/issues/665)) ([06f3615](https://github.com/core-ds/core-components/commit/06f3615c532f8ec2932d8a4d1fcbb1f5ee6b6a30))
- **modal:** restore styles after exited ([#663](https://github.com/core-ds/core-components/issues/663)) ([48a8d69](https://github.com/core-ds/core-components/commit/48a8d6986dcde6c191d8411d51f28e6f399e26e6))

# [2.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@1.1.2...@alfalab/core-components-base-modal@2.0.0) (2021-04-26)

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

## [1.1.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@1.1.1...@alfalab/core-components-base-modal@1.1.2) (2021-04-26)

**Note:** Version bump only for package @alfalab/core-components-base-modal

## [1.1.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-base-modal@1.1.0...@alfalab/core-components-base-modal@1.1.1) (2021-04-09)

### Bug Fixes

- **base-modal:** correct cb ([256a142](https://github.com/core-ds/core-components/commit/256a142398a9ada34386e92d012185763cedef5a))

# 1.1.0 (2021-04-09)

### Features

- **backdrop:** add component ([948a6c2](https://github.com/core-ds/core-components/commit/948a6c2fb5ec58edb2d087691ce4713d75da6e35))
