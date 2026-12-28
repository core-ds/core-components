# @alfalab/core-components-icon-button

## 8.0.17

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-button@13.4.0

## 8.0.16

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-button@13.3.1

## 8.0.15

### Patch Changes

<sup><time>16.11.2026</time></sup>

#### [#2451](https://github.com/core-ds/core-components/pull/2451)

##### ActionButton, CustomButton, IconButton, Button, PatternLockV1

- Рефакторинг, не влияющий на работу компонента

#### Обновлены зависимости

- @alfalab/core-components-button@13.3.0

## 8.0.14

### Patch Changes

<sup><time>30.10.2026</time></sup>

#### [#2434](https://github.com/core-ds/core-components/pull/2434)

##### IconButton

- Исправлен цвет спиннера в инвертированной палитре

## 8.0.13

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-button@13.2.5
- @alfalab/core-components-mq@6.0.10

## 8.0.12

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-button@13.2.4
- @alfalab/core-components-mq@6.0.9

## 8.0.11

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-button@13.2.3
- @alfalab/core-components-mq@6.0.8

## 8.0.10

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-button@13.2.2
- @alfalab/core-components-mq@6.0.7

## 8.0.9

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-button@13.2.1
- @alfalab/core-components-mq@6.0.6

## 8.0.8

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-button@13.2.0

## 8.0.7

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-button@13.1.4
- @alfalab/core-components-mq@6.0.5

## 8.0.6

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-button@13.1.3
- @alfalab/core-components-mq@6.0.4

## 8.0.5

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-button@13.1.2

## 8.0.4

### Patch Changes

<sup><time>06.03.2026</time></sup>

#### [#2102](https://github.com/core-ds/core-components/pull/2102)

##### Vars

- Удален файл `no-typography-index.css`

- Обновлены зависимости
    - @alfalab/core-components-button@13.1.1
    - @alfalab/core-components-mq@6.0.3

## 8.0.3

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-button@13.1.0

## 8.0.2

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-button@13.0.2
    - @alfalab/core-components-mq@6.0.2

## 8.0.1

### Patch Changes

<sup><time>05.02.2026</time></sup>

#### [#2047](https://github.com/core-ds/core-components/pull/2047)

- Корректная версия `alfasans`-пакетов в `package.json`

- Обновлены зависимости
    - @alfalab/core-components-button@13.0.1
    - @alfalab/core-components-mq@6.0.1

## 8.0.0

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
    - @alfalab/core-components-mq@6.0.0

## 7.0.5

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-button@12.1.1

## 7.0.4

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-button@12.1.0

## 7.0.3

### Patch Changes

<sup><time>08.12.2025</time></sup>

#### [#1965](https://github.com/core-ds/core-components/pull/1965)

##### IconButton

- Компонент разделен на desktop/mobile/responsive
- Изменён border-radius для всех тем
- Удалён border-radius из темы corp

## 7.0.2

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-button@12.0.2

## 7.0.1

### Patch Changes

<sup><time>26.08.2025</time></sup>

#### [#1827](https://github.com/core-ds/core-components/pull/1827)

- Добавлен общий `@define-mixin hover` и обновлены `icon-button` компоненты для использования миксина

<sup><time>26.08.2025</time></sup>

#### [#1801](https://github.com/core-ds/core-components/pull/1801)

- Исправлены `hover` стили на мобильных устройствах. Добавлен медиа-запрос `@media (hover: hover)` для ограничения hover эффектов только устройствами с поддержкой hover.

- Обновлены зависимости
    - @alfalab/core-components-button@12.0.1

## 7.0.0

### Major Changes

<sup><time>05.08.2025</time></sup>

#### [#1611](https://github.com/core-ds/core-components/pull/1611)

Обновлена сборка.

Добавлены пропущенные зависимости.

Синхронизированы версии зависимостей.

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-button@12.0.0

## 6.11.13

### Patch Changes

- Обновлены зависимости
    - button@11.11.10

## 6.11.12

### Patch Changes

- Обновлены зависимости
    - button@11.11.9

## 6.11.11

### Patch Changes

- Обновлены зависимости
    - button@11.11.8

## 6.11.10

### Patch Changes

- Обновлены зависимости
    - button@11.11.7

## 6.11.9

### Patch Changes

- Обновлены зависимости
    - button@11.11.6

## 6.11.8

### Patch Changes

- Обновлены зависимости
    - button@11.11.5

## 6.11.7

### Patch Changes

- Обновлены зависимости
    - button@11.11.4

## 6.11.6

### Patch Changes

<sup><time>09.01.2025</time></sup>

### [#1461](https://github.com/core-ds/core-components/pull/1461)

- Обновление зависимостей

- Обновлены зависимости
    - button@11.11.3

## 6.11.5

### Patch Changes

<sup><time>26.12.2024</time></sup>

### [#1497](https://github.com/core-ds/core-components/pull/1497)

- Добавлено sideEffects: false (package.json)

- Обновлены зависимости
    - button@11.11.2

## 6.11.4

### Patch Changes

<sup><time>13.12.2024</time></sup>

### [#1478](https://github.com/core-ds/core-components/pull/1478)

- Вендор classnames обновлён 2.3.1 -> 2.5.1

- Обновлены зависимости
    - button@11.11.1

## 6.11.3

### Patch Changes

- Обновлены зависимости
    - button@11.11.0

## 6.11.2

### Patch Changes

- Обновлены зависимости
    - button@11.10.2

## 6.11.1

### Patch Changes

- Обновлены зависимости
    - button@11.10.1

## 6.11.0

### Minor Changes

<sup><time>24.10.2024</time></sup>

### [#1387](https://github.com/core-ds/core-components/pull/1387)

- Обновление темы corp

### Patch Changes

- Обновлены зависимости
    - button@11.10.0

## 6.10.1

### Patch Changes

- Обновлены зависимости
    - button@11.9.0

## 6.10.0

### Minor Changes

<sup><time>20.09.2024</time></sup>

### [#1386](https://github.com/core-ds/core-components/pull/1386)

- Откат обновления темизации corp из версии 47.16.0

### Patch Changes

- Обновлены зависимости
    - button@11.8.0

## 6.9.1

### Patch Changes

- Обновлены зависимости
    - button@11.7.1

## 6.9.0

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

## 6.8.0

### Minor Changes

<sup><time>10.09.2024</time></sup>

### [#1347](https://github.com/core-ds/core-components/pull/1347)

- Добавлена сборка moderncssm (ES2020, esm, сырые css-модули, отключен импорт базовых токенов)

### Patch Changes

- Обновлены зависимости
    - button@11.6.0

## 6.7.5

### Patch Changes

- Обновлены зависимости
    - button@11.5.5

## 6.7.4

### Patch Changes

- Обновлены зависимости
    - button@11.5.4

## 6.7.3

### Patch Changes

- Обновлены зависимости
    - button@11.5.3

## 6.7.2

### Patch Changes

- Обновлены зависимости
    - button@11.5.2

## 6.7.1

### Patch Changes

- Обновлены зависимости
    - button@11.5.1

## 6.7.0

### Minor Changes

<sup><time>27.06.2024</time></sup>

### [#1258](https://github.com/core-ds/core-components/pull/1258)

- Заменили устаревшие цветовые токены на актуальные

### Patch Changes

- Обновлены зависимости
    - button@11.5.0

## 6.6.1

### Patch Changes

<sup><time>14.06.2024</time></sup>

### [#1235](https://github.com/core-ds/core-components/pull/1235)

- Добавлен параметр displayName для корректного отображения компонентов в React Devtools

- Обновлены зависимости
    - button@11.4.5

## 6.6.0

### Minor Changes

<sup><time>13.06.2024</time></sup>

### [#1225](https://github.com/core-ds/core-components/pull/1225)

- Добавлено новое свойство transparentBg, отвечающее за включение прозрачного фона у компонента

### Patch Changes

<sup><time>13.06.2024</time></sup>

### [#1229](https://github.com/core-ds/core-components/pull/1229)

- Изменили цветовые токены: color-light-neutral-1500 -> color-light-neutral-translucent-1300, color-light-neutral-1500-inverted -> color-light-neutral-translucent-1300-inverted, color-static-neutral-1500 -> color-static-neutral-translucent-1300, color-static-neutral-1500-inverted -> color-static-neutral-translucent-1300-inverted

- Обновлены зависимости
    - button@11.4.4

## 6.5.7

### Patch Changes

- Обновлены зависимости
    - button@11.4.3

## 6.5.6

### Patch Changes

- Обновлены зависимости
    - button@11.4.2

## 6.5.5

### Patch Changes

- Обновлены зависимости
    - button@11.4.1

## 6.5.4

### Patch Changes

- Обновлены зависимости
    - button@11.4.0

## 6.5.3

### Patch Changes

- Обновлены зависимости
    - button@11.3.0

## 6.5.2

### Patch Changes

- Обновлены зависимости
    - button@11.2.0

## 6.5.1

### Patch Changes

- Обновлены зависимости
    - button@11.1.1

## 6.5.0

### Minor Changes

### [#1004](https://github.com/core-ds/core-components/pull/1004)

- Добавлены новые размеры - 24, 32, 40, 48, 56

### Patch Changes

- Обновлены зависимости
    - button@11.1.0

## 6.4.3

### Patch Changes

- Обновлены зависимости
    - button@11.0.0

## 6.4.2

### Patch Changes

- Обновлены зависимости
    - button@10.0.2

## 6.4.1

### Patch Changes

- Обновлены зависимости
    - button@10.0.1

## 6.4.0

### Minor Changes

### [#931](https://github.com/core-ds/core-components/pull/931)

- В компонентах ActionButton, Badge, IconButton, InternationalPhoneInput, PickerButton, Spinner, StepperInput, UniversalDateInput цветовые токены изменены на новые (синхронизация и обновление цветовых токенов в рамках перевода их значений на базовую палитру)

### Patch Changes

- Обновлены зависимости
    - button@10.0.0

## 6.3.2

### Patch Changes

- Обновлены зависимости
    - button@9.1.0

## 6.3.1

### Patch Changes

- Обновлены зависимости
    - button@9.0.6

## 6.3.0

### Minor Changes

### [#871](https://github.com/core-ds/core-components/pull/871)

- Добавлена возможность прокинуть кастомый Component

## 6.2.5

### Patch Changes

- Обновлены зависимости
    - button@9.0.5

## 6.2.4

### Patch Changes

- Обновлены зависимости
    - button@9.0.4

## 6.2.3

### Patch Changes

- Обновлены зависимости
    - button@9.0.3

## 6.2.2

### Patch Changes

- Обновлены зависимости
    - button@9.0.2

## 6.2.1

### Patch Changes

- Обновлены зависимости
    - button@9.0.1

## 6.2.0

### Minor Changes

### [#713](https://github.com/core-ds/core-components/pull/713)

- Теперь каждый пакет публикуется с исходниками

### [#783](https://github.com/core-ds/core-components/pull/783)

- Расширен тип пропа icon, теперь разрешено передавать ReactElement

### Patch Changes

- Обновлены зависимости
    - button@9.0.0

## 6.1.3

### Patch Changes

### [#766](https://github.com/core-ds/core-components/pull/766)

- Удален скрипт отправки статистики (send-stats)

- Обновлены зависимости
    - button@8.5.1

## 6.1.2

### Patch Changes

- Обновлены зависимости
    - button@8.5.0

## 6.1.1

### Patch Changes

- Обновлены зависимости
    - button@8.4.0

## 6.1.0

### Minor Changes

### [#635](https://github.com/core-ds/core-components/pull/635)

- В компонент IconButton добавлен пропс alignIcon, отвечающий за выравнивание иконки

## 6.0.12

### Patch Changes

- Обновлены зависимости
    - button@8.3.0

## 6.0.11

### Patch Changes

- Обновлены зависимости
    - button@8.2.0

## 6.0.10

### Patch Changes

- Обновлены зависимости
    - button@8.1.0

## 6.0.9

### Patch Changes

### [#588](https://github.com/core-ds/core-components/pull/588)

- Добавлен \_\_esModule в cjs экспорт

- Обновлены зависимости
    - button@8.0.0

## 6.0.8

### Patch Changes

- Обновлены зависимости
    - button@7.1.1

## 6.0.7

### Patch Changes

### [#526](https://github.com/core-ds/core-components/pull/526)

- В зависимости добавлена библиотека tslib

- Обновлены зависимости
    - button@7.1.0

## 6.0.6

### Patch Changes

- Обновлены зависимости
    - button@7.0.5

## 6.0.5

### Patch Changes

- Обновлены зависимости
    - button@7.0.4

## 6.0.4

### Patch Changes

- Обновлены зависимости
    - button@7.0.3

## 6.0.3

### Patch Changes

### [#430](https://github.com/core-ds/core-components/pull/430)

- Поднята специфичность стилей

## 6.0.2

### Patch Changes

### [#418](https://github.com/core-ds/core-components/pull/418)

- Исправлена проблема с default-импортом в cjs форматах

- Обновлены зависимости
    - button@7.0.2

## 6.0.1

### Patch Changes

- Обновлены зависимости
    - button@7.0.1

## 6.0.0

### Major Changes

### [#292](https://github.com/core-ds/core-components/pull/292)

- Новые стили кнопок в теме default
- Новый вид состояния loading во всех темах (Loader заменён на Spinner)<br />
- Исправлена высота кнопки ghost в размерах s/m/l/xl (увеличилась на 4px)<br />
- Исправлена ширина кнопок secondary/tertiary (уменьшилась на 2px)<br />

### Patch Changes

- Обновлены зависимости
    - button@7.0.0

## 5.0.5

### Patch Changes

- Updated dependencies [[#282](https://github.com/core-ds/core-components/pull/282)]
    - @alfalab/core-components-button@6.1.2

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [5.0.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@5.0.3...@alfalab/core-components-icon-button@5.0.4) (2022-09-12)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [5.0.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@5.0.2...@alfalab/core-components-icon-button@5.0.3) (2022-09-02)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [5.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@5.0.1...@alfalab/core-components-icon-button@5.0.2) (2022-08-31)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [5.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@5.0.0...@alfalab/core-components-icon-button@5.0.1) (2022-08-19)

**Note:** Version bump only for package @alfalab/core-components-icon-button

# [5.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@4.3.2...@alfalab/core-components-icon-button@5.0.0) (2022-08-17)

### Features

- removed dist directory in published packages ([#200](https://github.com/core-ds/core-components/issues/200)) ([8af8fee](https://github.com/core-ds/core-components/commit/8af8fee53ca0bd19fa2d1ca1422e0df23096e2c8))

### BREAKING CHANGES

- Изменена директория расположения индексных файлов в опубликованных пакетах (удалена
  директория dist)

## [4.3.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@4.3.1...@alfalab/core-components-icon-button@4.3.2) (2022-08-17)

### Bug Fixes

- returned dist directory ([#199](https://github.com/core-ds/core-components/issues/199)) ([fabc15e](https://github.com/core-ds/core-components/commit/fabc15effa1457ca65ec7238206f1b1fc2a2a613))

## [4.3.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@4.3.0...@alfalab/core-components-icon-button@4.3.1) (2022-08-11)

**Note:** Version bump only for package @alfalab/core-components-icon-button

# [4.3.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@4.2.3...@alfalab/core-components-icon-button@4.3.0) (2022-08-04)

### Features

- react 18 support ([#159](https://github.com/core-ds/core-components/issues/159)) ([2e6693c](https://github.com/core-ds/core-components/commit/2e6693c62f534e333aadb7d3fff4ffd78ac84c63))

## [4.2.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@4.2.2...@alfalab/core-components-icon-button@4.2.3) (2022-07-18)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [4.2.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@4.2.1...@alfalab/core-components-icon-button@4.2.2) (2022-07-15)

### Bug Fixes

- bump packages version ([#153](https://github.com/core-ds/core-components/issues/153)) ([fd3e082](https://github.com/core-ds/core-components/commit/fd3e08205672129cdce04e1000c673f2cd9c10da))

## [4.2.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@4.2.0...@alfalab/core-components-icon-button@4.2.1) (2022-07-14)

**Note:** Version bump only for package @alfalab/core-components-icon-button

# [4.2.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@4.1.14...@alfalab/core-components-icon-button@4.2.0) (2022-06-28)

### Features

- circumflexus retrieval ([#57](https://github.com/core-ds/core-components/issues/57)) ([3820da8](https://github.com/core-ds/core-components/commit/3820da818bcdcbee6904c648b3e29c3c828fe202))

## [4.1.14](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@4.1.13...@alfalab/core-components-icon-button@4.1.14) (2022-06-24)

### Bug Fixes

- **icon-button:** fix disabled colors ([#104](https://github.com/core-ds/core-components/issues/104)) ([3f03849](https://github.com/core-ds/core-components/commit/3f038495bb63f72cd81ceeedbe55b52119581d57))

## [4.1.13](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@4.1.12...@alfalab/core-components-icon-button@4.1.13) (2022-06-23)

### Bug Fixes

- fixed launch storybook in IE ([#52](https://github.com/core-ds/core-components/issues/52)) ([379528b](https://github.com/core-ds/core-components/commit/379528b4ee24183dec38930ea15a31661b994085))

## [4.1.12](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@4.1.11...@alfalab/core-components-icon-button@4.1.12) (2022-06-20)

### Bug Fixes

- **icon-button:** fix loading ([#105](https://github.com/core-ds/core-components/issues/105)) ([0b133f0](https://github.com/core-ds/core-components/commit/0b133f042e86702ec2861915f2cdbcdbad9ca905))

## [4.1.11](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@4.1.10...@alfalab/core-components-icon-button@4.1.11) (2022-06-03)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [4.1.6](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@4.1.5...@alfalab/core-components-icon-button@4.1.6) (2022-02-15)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [4.1.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@4.1.4...@alfalab/core-components-icon-button@4.1.5) (2022-02-09)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [4.1.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@4.1.3...@alfalab/core-components-icon-button@4.1.4) (2022-02-03)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [4.1.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@4.1.2...@alfalab/core-components-icon-button@4.1.3) (2022-02-02)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [4.1.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@4.1.1...@alfalab/core-components-icon-button@4.1.2) (2021-12-29)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [4.1.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@4.1.0...@alfalab/core-components-icon-button@4.1.1) (2021-12-14)

**Note:** Version bump only for package @alfalab/core-components-icon-button

# [4.1.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@4.0.1...@alfalab/core-components-icon-button@4.1.0) (2021-12-09)

### Features

- **file-upload-item:** обновлен внешний вид ([#902](https://github.com/core-ds/core-components/issues/902)) ([d0f7d1e](https://github.com/core-ds/core-components/commit/d0f7d1ebdf302711a01549e86d0d8a5129b66d82))

## [4.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@4.0.0...@alfalab/core-components-icon-button@4.0.1) (2021-12-08)

**Note:** Version bump only for package @alfalab/core-components-icon-button

# [4.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@3.3.1...@alfalab/core-components-icon-button@4.0.0) (2021-11-26)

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

## [3.3.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@3.3.0...@alfalab/core-components-icon-button@3.3.1) (2021-09-14)

**Note:** Version bump only for package @alfalab/core-components-icon-button

# [3.3.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@3.2.1...@alfalab/core-components-icon-button@3.3.0) (2021-08-31)

### Features

- **icon-button:** added 'target' attribute, when IconButton is link ([#823](https://github.com/core-ds/core-components/issues/823)) ([b2aab6b](https://github.com/core-ds/core-components/commit/b2aab6be98e01d0e99863f016e08bde384a4ff3c))

## [3.2.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@3.2.0...@alfalab/core-components-icon-button@3.2.1) (2021-08-27)

**Note:** Version bump only for package @alfalab/core-components-icon-button

# [3.2.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@3.1.0...@alfalab/core-components-icon-button@3.2.0) (2021-08-23)

### Features

- **icon-button:** Rest props for IconButton from Button ([#805](https://github.com/core-ds/core-components/issues/805)) ([ee4e170](https://github.com/core-ds/core-components/commit/ee4e170b6b59800e283080d36bddfdcfe4b57561))

# [3.1.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@3.0.3...@alfalab/core-components-icon-button@3.1.0) (2021-08-04)

### Features

- add mods colors ([#770](https://github.com/core-ds/core-components/issues/770)) ([fe985f4](https://github.com/core-ds/core-components/commit/fe985f467b4d47a5152e168d2ab3846872d1a574))

## [3.0.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@3.0.2...@alfalab/core-components-icon-button@3.0.3) (2021-07-23)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [3.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@3.0.1...@alfalab/core-components-icon-button@3.0.2) (2021-07-19)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [3.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@3.0.0...@alfalab/core-components-icon-button@3.0.1) (2021-07-09)

**Note:** Version bump only for package @alfalab/core-components-icon-button

# [3.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@2.0.2...@alfalab/core-components-icon-button@3.0.0) (2021-07-08)

### Features

- upgrade storybook ([#696](https://github.com/core-ds/core-components/issues/696))

## [2.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@2.0.1...@alfalab/core-components-icon-button@2.0.2) (2021-06-04)

### Bug Fixes

- **icon-button:** fix typo in css variable ([#675](https://github.com/core-ds/core-components/issues/675)) ([b227d07](https://github.com/core-ds/core-components/commit/b227d073797f995baf2474a52f4f6df7c6555e91))

## [2.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@2.0.0...@alfalab/core-components-icon-button@2.0.1) (2021-05-31)

**Note:** Version bump only for package @alfalab/core-components-icon-button

# [2.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@1.3.3...@alfalab/core-components-icon-button@2.0.0) (2021-05-25)

### Features

- **button:** add inverted ([#649](https://github.com/core-ds/core-components/issues/649)) ([be321b0](https://github.com/core-ds/core-components/commit/be321b07e99d20824138ad65141f3fbed1b6e315)), closes [#658](https://github.com/core-ds/core-components/issues/658) [#657](https://github.com/core-ds/core-components/issues/657)

### BREAKING CHANGES

- **button:** remove inverted themes

## [1.3.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@1.3.2...@alfalab/core-components-icon-button@1.3.3) (2021-05-25)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [1.3.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@1.3.1...@alfalab/core-components-icon-button@1.3.2) (2021-05-18)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [1.3.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@1.3.0...@alfalab/core-components-icon-button@1.3.1) (2021-05-07)

**Note:** Version bump only for package @alfalab/core-components-icon-button

# [1.3.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@1.2.1...@alfalab/core-components-icon-button@1.3.0) (2021-05-07)

### Features

- **icon-button:** add negative view ([#635](https://github.com/core-ds/core-components/issues/635)) ([7006116](https://github.com/core-ds/core-components/commit/70061167d1e00a786e28c53ebb26e4e174d03311))

## [1.2.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@1.2.0...@alfalab/core-components-icon-button@1.2.1) (2021-04-26)

**Note:** Version bump only for package @alfalab/core-components-icon-button

# [1.2.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@1.1.9...@alfalab/core-components-icon-button@1.2.0) (2021-04-06)

### Features

- **vars:** fresh colors ([10907ec](https://github.com/core-ds/core-components/commit/10907eca0f5556795529a90b41d2bc663ea01dfe))

## [1.1.9](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@1.1.8...@alfalab/core-components-icon-button@1.1.9) (2021-04-01)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [1.1.8](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@1.1.7...@alfalab/core-components-icon-button@1.1.8) (2021-03-30)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [1.1.7](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@1.1.6...@alfalab/core-components-icon-button@1.1.7) (2021-03-24)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [1.1.6](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@1.1.5...@alfalab/core-components-icon-button@1.1.6) (2021-03-19)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [1.1.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@1.1.3...@alfalab/core-components-icon-button@1.1.5) (2021-03-18)

### Bug Fixes

- one more sborka bug ([#579](https://github.com/core-ds/core-components/issues/579)) ([9fbe0be](https://github.com/core-ds/core-components/commit/9fbe0beca56ec5971de78b3f6cda25305b260efc))

## [1.1.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@1.1.2...@alfalab/core-components-icon-button@1.1.3) (2021-03-16)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [1.1.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@1.1.1...@alfalab/core-components-icon-button@1.1.2) (2021-03-15)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [1.1.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@1.1.0...@alfalab/core-components-icon-button@1.1.1) (2021-03-14)

### Bug Fixes

- **button:** set type button by default ([#564](https://github.com/core-ds/core-components/issues/564)) ([59fdefd](https://github.com/core-ds/core-components/commit/59fdefd4f37fbe589840aa8944d88bde5b8cda6e))

# [1.1.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@1.0.7...@alfalab/core-components-icon-button@1.1.0) (2021-03-10)

### Features

- **icon-button:** inverted theme ([#550](https://github.com/core-ds/core-components/issues/550)) ([98c3691](https://github.com/core-ds/core-components/commit/98c36919f682041278aa31753f1d18be95358df1))

## [1.0.7](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@1.0.6...@alfalab/core-components-icon-button@1.0.7) (2021-03-04)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [1.0.6](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@1.0.5...@alfalab/core-components-icon-button@1.0.6) (2021-03-03)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [1.0.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@1.0.4...@alfalab/core-components-icon-button@1.0.5) (2021-03-03)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [1.0.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@1.0.3...@alfalab/core-components-icon-button@1.0.4) (2021-03-03)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [1.0.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@1.0.2...@alfalab/core-components-icon-button@1.0.3) (2021-02-20)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [1.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@1.0.1...@alfalab/core-components-icon-button@1.0.2) (2021-02-19)

**Note:** Version bump only for package @alfalab/core-components-icon-button

## [1.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-icon-button@1.0.0...@alfalab/core-components-icon-button@1.0.1) (2021-02-18)

**Note:** Version bump only for package @alfalab/core-components-icon-button
