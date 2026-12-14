# @alfalab/core-components-custom-button

## 5.1.2

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-button@13.4.0

## 5.1.1

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-polymorphic@0.1.0
- @alfalab/core-components-button@13.3.1

## 5.1.0

### Minor Changes

<sup><time>16.11.2026</time></sup>

#### [#2453](https://github.com/core-ds/core-components/pull/2453)

##### CustomButton

- В проп `stateType` добавлен вариант `none`. Это значение отключает встроенные состояния, их нужно определить самостоятельно через className

### Patch Changes

<sup><time>16.11.2026</time></sup>

#### [#2451](https://github.com/core-ds/core-components/pull/2451)

##### ActionButton, CustomButton, IconButton, Button, PatternLockV1

- Рефакторинг, не влияющий на работу компонента

<sup><time>16.11.2026</time></sup>

#### [#2451](https://github.com/core-ds/core-components/pull/2451)

##### CustomButton

- Исправлено состояние `disabled`

#### Обновлены зависимости

- @alfalab/core-components-button@13.3.0
- @alfalab/core-components-polymorphic@0.0.1

## 5.0.14

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-button@13.2.5

## 5.0.13

### Patch Changes

<sup><time>19.10.2026</time></sup>

#### [#2409](https://github.com/core-ds/core-components/pull/2409)

##### CustomButton

- Исправлена подсветка в состояниях hover/active, сломавшаяся в результате регресса ([#1669](https://github.com/core-ds/core-components/pull/1669))
- Убран класс `undefined`, добавлявшийся кнопке в состоянии `loading`

## 5.0.12

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-button@13.2.4

## 5.0.11

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-button@13.2.3

## 5.0.10

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-button@13.2.2

## 5.0.9

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-button@13.2.1

## 5.0.8

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-button@13.2.0

## 5.0.7

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-button@13.1.4

## 5.0.6

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-button@13.1.3

## 5.0.5

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-button@13.1.2

## 5.0.4

### Patch Changes

<sup><time>06.03.2026</time></sup>

#### [#2102](https://github.com/core-ds/core-components/pull/2102)

##### Vars

- Удален файл `no-typography-index.css`

- Обновлены зависимости
    - @alfalab/core-components-button@13.1.1

## 5.0.3

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-button@13.1.0

## 5.0.2

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-button@13.0.2

## 5.0.1

### Patch Changes

<sup><time>05.02.2026</time></sup>

#### [#2047](https://github.com/core-ds/core-components/pull/2047)

- Корректная версия `alfasans`-пакетов в `package.json`

- Обновлены зависимости
    - @alfalab/core-components-button@13.0.1

## 5.0.0

### Major Changes

<sup><time>04.02.2026</time></sup>

#### [#1638](https://github.com/core-ds/core-components/pull/1638)

##### Button

- Удален `view=link` и `view=ghost`, которые были помечены как `deprecated` в `core-components@45.x.x`
- Удален `view=filled`, который был помечен как `deprecated` в `core-components@21.x.x`
- Удалены буквенные размеры компонента, которые были отмечены как `deprecated` в `core-components@44.x.x` (замените `xxs, xs, s, m, l, xl` на `32, 40, 48, 56, 64, 72` соответственно)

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

- Обновлены зависимости
    - @alfalab/core-components-button@13.0.0

## 4.1.1

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-button@12.1.1

## 4.1.0

### Minor Changes

<sup><time>23.01.2026</time></sup>

#### [#1946](https://github.com/core-ds/core-components/pull/1946)

##### Attach, Button, CustomButton, PickerButton, CustomPickerButton, SidePanel

- Изменены border-radius во всех темах в desktop версии

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-button@12.1.0

## 4.0.2

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-button@12.0.2

## 4.0.1

### Patch Changes

<sup><time>26.08.2025</time></sup>

#### [#1801](https://github.com/core-ds/core-components/pull/1801)

- Исправлены `hover` стили на мобильных устройствах. Добавлен медиа-запрос `@media (hover: hover)` для ограничения hover эффектов только устройствами с поддержкой hover.

- Обновлены зависимости
    - @alfalab/core-components-button@12.0.1

## 4.0.0

### Major Changes

<sup><time>05.08.2025</time></sup>

#### [#1611](https://github.com/core-ds/core-components/pull/1611)

Обновлена сборка.

Добавлены пропущенные зависимости.

Синхронизированы версии зависимостей.

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-button@12.0.0

## 3.12.9

### Patch Changes

- Обновлены зависимости
    - button@11.11.10

## 3.12.8

### Patch Changes

- Обновлены зависимости
    - button@11.11.9

## 3.12.7

### Patch Changes

- Обновлены зависимости
    - button@11.11.8

## 3.12.6

### Patch Changes

<sup><time>18.04.2025</time></sup>

### [#1669](https://github.com/core-ds/core-components/pull/1669)

- Реализация прозрачного `border` для синхронизации размеров Button/CustomButton

## 3.12.5

### Patch Changes

- Обновлены зависимости
    - button@11.11.7

## 3.12.4

### Patch Changes

- Обновлены зависимости
    - button@11.11.6

## 3.12.3

### Patch Changes

- Обновлены зависимости
    - button@11.11.5

## 3.12.2

### Patch Changes

- Обновлены зависимости
    - button@11.11.4

## 3.12.1

### Patch Changes

<sup><time>09.01.2025</time></sup>

### [#1461](https://github.com/core-ds/core-components/pull/1461)

- Обновление зависимостей

- Обновлены зависимости
    - button@11.11.3

## 3.12.0

### Minor Changes

<sup><time>26.12.2024</time></sup>

### [#1472](https://github.com/core-ds/core-components/pull/1472)

- Добавлена возможность импортировать desktop / mobile по отдельности

### Patch Changes

<sup><time>26.12.2024</time></sup>

### [#1497](https://github.com/core-ds/core-components/pull/1497)

- Добавлено sideEffects: false (package.json)

- Обновлены зависимости
    - button@11.11.2

## 3.11.1

### Patch Changes

<sup><time>13.12.2024</time></sup>

### [#1478](https://github.com/core-ds/core-components/pull/1478)

- Вендор classnames обновлён 2.3.1 -> 2.5.1

- Обновлены зависимости
    - button@11.11.1

## 3.11.0

### Minor Changes

<sup><time>10.12.2024</time></sup>

### [#1452](https://github.com/core-ds/core-components/pull/1452)

- Изменены цвета заблокированного состояния

### Patch Changes

- Обновлены зависимости
    - button@11.11.0

## 3.10.2

### Patch Changes

- Обновлены зависимости
    - button@11.10.2

## 3.10.1

### Patch Changes

<sup><time>18.11.2024</time></sup>

### [#1426](https://github.com/core-ds/core-components/pull/1426)

- Добавлен пакет @alfalab/core-config для глобальных настроек библиотеки. В него включены параметры: breakpoint для переключения между десктопной и мобильной версиями и client для выбора версии по умолчанию при серверном рендеринге

- Обновлены зависимости
    - button@11.10.1

## 3.10.0

### Minor Changes

<sup><time>24.10.2024</time></sup>

### [#1387](https://github.com/core-ds/core-components/pull/1387)

- Обновление темы corp

### Patch Changes

- Обновлены зависимости
    - button@11.10.0

## 3.9.1

### Patch Changes

- Обновлены зависимости
    - button@11.9.0

## 3.9.0

### Minor Changes

<sup><time>20.09.2024</time></sup>

### [#1386](https://github.com/core-ds/core-components/pull/1386)

- Откат обновления темизации corp из версии 47.16.0

### Patch Changes

- Обновлены зависимости
    - button@11.8.0

## 3.8.1

### Patch Changes

- Обновлены зависимости
    - button@11.7.1

## 3.8.0

### Minor Changes

<sup><time>13.09.2024</time></sup>

### [#1360](https://github.com/core-ds/core-components/pull/1360)

- Обновление темы corp

### Patch Changes

<sup><time>13.09.2024</time></sup>

### [#1370](https://github.com/core-ds/core-components/pull/1370)

- Заменили числовые значения на переменные отступов

- Обновлены зависимости
    - button@11.7.0

## 3.7.0

### Minor Changes

<sup><time>10.09.2024</time></sup>

### [#1347](https://github.com/core-ds/core-components/pull/1347)

- Добавлена сборка moderncssm (ES2020, esm, сырые css-модули, отключен импорт базовых токенов)

### Patch Changes

- Обновлены зависимости
    - button@11.6.0

## 3.6.5

### Patch Changes

- Обновлены зависимости
    - button@11.5.5

## 3.6.4

### Patch Changes

- Обновлены зависимости
    - button@11.5.4

## 3.6.3

### Patch Changes

- Обновлены зависимости
    - button@11.5.3

## 3.6.2

### Patch Changes

- Обновлены зависимости
    - button@11.5.2

## 3.6.1

### Patch Changes

- Обновлены зависимости
    - button@11.5.1

## 3.6.0

### Minor Changes

<sup><time>27.06.2024</time></sup>

### [#1258](https://github.com/core-ds/core-components/pull/1258)

- Заменили устаревшие цветовые токены на актуальные

### Patch Changes

- Обновлены зависимости
    - button@11.5.0

## 3.5.6

### Patch Changes

<sup><time>14.06.2024</time></sup>

### [#1235](https://github.com/core-ds/core-components/pull/1235)

- Добавлен параметр displayName для корректного отображения компонентов в React Devtools

- Обновлены зависимости
    - button@11.4.5

## 3.5.5

### Patch Changes

- Обновлены зависимости
    - button@11.4.4

## 3.5.4

### Patch Changes

- Обновлены зависимости
    - button@11.4.3

## 3.5.3

### Patch Changes

- Обновлены зависимости
    - button@11.4.2

## 3.5.2

### Patch Changes

- Обновлены зависимости
    - button@11.4.1

## 3.5.1

### Patch Changes

- Обновлены зависимости
    - button@11.4.0

## 3.5.0

### Minor Changes

<sup><time>12.02.2024</time></sup>

### [#1021](https://github.com/core-ds/core-components/pull/1021)

- Добавлены новые способы указать размеры - 32, 40, 48, 56, 64, 72. Буквенные значения размеров xxs, xs, s, m, l, xl теперь deprecated, используйте вместо них 32, 40, 48, 56, 64, 72 соответственно

### Patch Changes

- Обновлены зависимости
    - button@11.3.0

## 3.4.3

### Patch Changes

- Обновлены зависимости
    - button@11.2.0

## 3.4.2

### Patch Changes

- Обновлены зависимости
    - button@11.1.1

## 3.4.1

### Patch Changes

- Обновлены зависимости
    - button@11.1.0

## 3.4.0

### Minor Changes

### [#966](https://github.com/core-ds/core-components/pull/966)

- В компонентах CustomButton, Link и PickerButton цветовые токены изменены на новые (синхронизация и обновление цветовых токенов в рамках перевода их значений на базовую палитру)

### Patch Changes

- Обновлены зависимости
    - button@11.0.0

## 3.3.10

### Patch Changes

- Обновлены зависимости
    - button@10.0.2

## 3.3.9

### Patch Changes

- Обновлены зависимости
    - button@10.0.1

## 3.3.8

### Patch Changes

- Обновлены зависимости
    - button@10.0.0

## 3.3.7

### Patch Changes

- Обновлены зависимости
    - button@9.1.0

## 3.3.6

### Patch Changes

- Обновлены зависимости
    - button@9.0.6

## 3.3.5

### Patch Changes

- Обновлены зависимости
    - button@9.0.5

## 3.3.4

### Patch Changes

- Обновлены зависимости
    - button@9.0.4

## 3.3.3

### Patch Changes

- Обновлены зависимости
    - button@9.0.3

## 3.3.2

### Patch Changes

- Обновлены зависимости
    - button@9.0.2

## 3.3.1

### Patch Changes

- Обновлены зависимости
    - button@9.0.1

## 3.3.0

### Minor Changes

### [#713](https://github.com/core-ds/core-components/pull/713)

- Теперь каждый пакет публикуется с исходниками

### Patch Changes

- Обновлены зависимости
    - button@9.0.0

## 3.2.2

### Patch Changes

### [#766](https://github.com/core-ds/core-components/pull/766)

- Удален скрипт отправки статистики (send-stats)

- Обновлены зависимости
    - button@8.5.1

## 3.2.1

### Patch Changes

- Обновлены зависимости
    - button@8.5.0

## 3.2.0

### Minor Changes

### [#677](https://github.com/core-ds/core-components/pull/677)

- Добавлены новые цвета и режимы

## 3.1.9

### Patch Changes

- Обновлены зависимости
    - button@8.4.0

## 3.1.8

### Patch Changes

- Обновлены зависимости
    - button@8.3.0

## 3.1.7

### Patch Changes

- Обновлены зависимости
    - button@8.2.0

## 3.1.6

### Patch Changes

- Обновлены зависимости
    - button@8.1.0

## 3.1.5

### Patch Changes

### [#588](https://github.com/core-ds/core-components/pull/588)

- Добавлен \_\_esModule в cjs экспорт

- Обновлены зависимости
    - button@8.0.0

## 3.1.4

### Patch Changes

- Обновлены зависимости
    - button@7.1.1

## 3.1.3

### Patch Changes

### [#526](https://github.com/core-ds/core-components/pull/526)

- В зависимости добавлена библиотека tslib

- Обновлены зависимости
    - button@7.1.0

## 3.1.2

### Patch Changes

- Обновлены зависимости
    - button@7.0.5

## 3.1.1

### Patch Changes

- Обновлены зависимости
    - button@7.0.4

## 3.1.0

### Minor Changes

### [#456](https://github.com/core-ds/core-components/pull/456)

- Добавлен новый пропс stateType, отвечающий за затемнение / осветление цвета фона

### Patch Changes

- Обновлены зависимости
    - button@7.0.3

## 3.0.2

### Patch Changes

### [#418](https://github.com/core-ds/core-components/pull/418)

- Исправлена проблема с default-импортом в cjs форматах

- Обновлены зависимости
    - button@7.0.2

## 3.0.1

### Patch Changes

- Обновлены зависимости
    - button@7.0.1

## 3.0.0

### Major Changes

### [#292](https://github.com/core-ds/core-components/pull/292)

- Новые стили кнопок в теме default
- Новый вид состояния loading во всех темах (Loader заменён на Spinner)<br />
- Исправлена высота кнопки ghost в размерах s/m/l/xl (увеличилась на 4px)<br />
- Исправлена ширина кнопок secondary/tertiary (уменьшилась на 2px)<br />

### Patch Changes

- Обновлены зависимости
    - button@7.0.0

## 2.0.5

### Patch Changes

- Updated dependencies [[#282](https://github.com/core-ds/core-components/pull/282)]
    - @alfalab/core-components-button@6.1.2

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.0.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-custom-button@2.0.3...@alfalab/core-components-custom-button@2.0.4) (2022-09-12)

**Note:** Version bump only for package @alfalab/core-components-custom-button

## [2.0.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-custom-button@2.0.2...@alfalab/core-components-custom-button@2.0.3) (2022-09-02)

**Note:** Version bump only for package @alfalab/core-components-custom-button

## [2.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-custom-button@2.0.1...@alfalab/core-components-custom-button@2.0.2) (2022-08-31)

**Note:** Version bump only for package @alfalab/core-components-custom-button

## [2.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-custom-button@2.0.0...@alfalab/core-components-custom-button@2.0.1) (2022-08-19)

**Note:** Version bump only for package @alfalab/core-components-custom-button

# [2.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-custom-button@1.4.2...@alfalab/core-components-custom-button@2.0.0) (2022-08-17)

### Features

- removed dist directory in published packages ([#200](https://github.com/core-ds/core-components/issues/200)) ([8af8fee](https://github.com/core-ds/core-components/commit/8af8fee53ca0bd19fa2d1ca1422e0df23096e2c8))

### BREAKING CHANGES

- Изменена директория расположения индексных файлов в опубликованных пакетах (удалена
  директория dist)

## [1.4.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-custom-button@1.4.1...@alfalab/core-components-custom-button@1.4.2) (2022-08-17)

### Bug Fixes

- returned dist directory ([#199](https://github.com/core-ds/core-components/issues/199)) ([fabc15e](https://github.com/core-ds/core-components/commit/fabc15effa1457ca65ec7238206f1b1fc2a2a613))

## [1.4.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-custom-button@1.4.0...@alfalab/core-components-custom-button@1.4.1) (2022-08-11)

**Note:** Version bump only for package @alfalab/core-components-custom-button

# [1.4.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-custom-button@1.3.3...@alfalab/core-components-custom-button@1.4.0) (2022-08-04)

### Features

- react 18 support ([#159](https://github.com/core-ds/core-components/issues/159)) ([2e6693c](https://github.com/core-ds/core-components/commit/2e6693c62f534e333aadb7d3fff4ffd78ac84c63))

## [1.3.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-custom-button@1.3.2...@alfalab/core-components-custom-button@1.3.3) (2022-07-18)

**Note:** Version bump only for package @alfalab/core-components-custom-button

## [1.3.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-custom-button@1.3.1...@alfalab/core-components-custom-button@1.3.2) (2022-07-15)

### Bug Fixes

- bump packages version ([#153](https://github.com/core-ds/core-components/issues/153)) ([fd3e082](https://github.com/core-ds/core-components/commit/fd3e08205672129cdce04e1000c673f2cd9c10da))

## [1.3.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-custom-button@1.3.0...@alfalab/core-components-custom-button@1.3.1) (2022-07-14)

**Note:** Version bump only for package @alfalab/core-components-custom-button

# [1.3.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-custom-button@1.2.7...@alfalab/core-components-custom-button@1.3.0) (2022-06-28)

### Features

- circumflexus retrieval ([#57](https://github.com/core-ds/core-components/issues/57)) ([3820da8](https://github.com/core-ds/core-components/commit/3820da818bcdcbee6904c648b3e29c3c828fe202))

## [1.2.7](https://github.com/core-ds/core-components/compare/@alfalab/core-components-custom-button@1.2.6...@alfalab/core-components-custom-button@1.2.7) (2022-06-23)

### Bug Fixes

- fixed launch storybook in IE ([#52](https://github.com/core-ds/core-components/issues/52)) ([379528b](https://github.com/core-ds/core-components/commit/379528b4ee24183dec38930ea15a31661b994085))

## [1.2.6](https://github.com/core-ds/core-components/compare/@alfalab/core-components-custom-button@1.2.5...@alfalab/core-components-custom-button@1.2.6) (2022-06-03)

**Note:** Version bump only for package @alfalab/core-components-custom-button

## [1.2.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-custom-button@1.2.0...@alfalab/core-components-custom-button@1.2.1) (2022-02-15)

**Note:** Version bump only for package @alfalab/core-components-custom-button

# [1.2.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-custom-button@1.1.3...@alfalab/core-components-custom-button@1.2.0) (2022-02-09)

### Features

- **themes:** introducing intranet theme ([#983](https://github.com/core-ds/core-components/issues/983)) ([85eb9cf](https://github.com/core-ds/core-components/commit/85eb9cfffeef31b886c5123d6333e177c261ac62))

## [1.1.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-custom-button@1.1.2...@alfalab/core-components-custom-button@1.1.3) (2022-02-03)

### Bug Fixes

- **loader:** fix animation in IE ([#970](https://github.com/core-ds/core-components/issues/970)) ([03df943](https://github.com/core-ds/core-components/commit/03df9438f00bda639aae78aadb940161112a2672))

## [1.1.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-custom-button@1.1.1...@alfalab/core-components-custom-button@1.1.2) (2022-02-02)

### Bug Fixes

- **themes:** fix font weight mobile button ([#972](https://github.com/core-ds/core-components/issues/972)) ([447a89d](https://github.com/core-ds/core-components/commit/447a89dde25aa7659d771ae1c722086354323706))

## [1.1.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-custom-button@1.1.0...@alfalab/core-components-custom-button@1.1.1) (2021-12-29)

**Note:** Version bump only for package @alfalab/core-components-custom-button

# 1.1.0 (2021-12-14)

### Bug Fixes

- **custom-button:** fix color variable & component description ([5b9df4d](https://github.com/core-ds/core-components/commit/5b9df4dffa070b8339f0e208c0d14c72ecdb2012))
- **custom-button:** fix props type ([a1bf943](https://github.com/core-ds/core-components/commit/a1bf94319b8844cbb3fc7d4626d2232357d72f63))

### Features

- **custom-button:** add custom-button component ([983bcd7](https://github.com/core-ds/core-components/commit/983bcd7119c6f674ed15ed5bfe069349449f84c8))
