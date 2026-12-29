# @alfalab/core-components-with-suffix

## 6.1.2

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-input@17.3.2

## 6.1.1

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-input@17.3.1

## 6.1.0

### Minor Changes

<sup><time>28.11.2026</time></sup>

#### [#2478](https://github.com/core-ds/core-components/pull/2478)

##### WithSuffix

- Добавлен компонент `SuffixInput`
- `withSuffix` и `withSuffixProps` помечены как `deprecated` и будет удалены в следующем мажорном релизе

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-polymorphic@0.1.0
- @alfalab/core-components-input@17.3.0

## 6.0.19

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-input@17.2.5

## 6.0.18

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-input@17.2.4

## 6.0.17

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.4.0
- @alfalab/core-components-input@17.2.3
- @alfalab/core-components-portal@5.0.7

## 6.0.16

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.3.0
- @alfalab/core-components-input@17.2.2
- @alfalab/core-components-portal@5.0.6

## 6.0.15

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.4
- @alfalab/core-components-input@17.2.1
- @alfalab/core-components-portal@5.0.5

## 6.0.14

### Patch Changes

<sup><time>16.08.2026</time></sup>

#### [#2320](https://github.com/core-ds/core-components/pull/2320)

##### IntlPhoneInput, MaskedInput, WithSuffix, Calendar, Textarea, Popover, Tooltip

- Исправление работы `ref`, которое могло вызывать ошибку `Maximum update depth exceeded`

## 6.0.13

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-input@17.2.0

## 6.0.12

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-input@17.1.10
- @alfalab/core-components-portal@5.0.4

## 6.0.11

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-input@17.1.9
- @alfalab/core-components-portal@5.0.3

## 6.0.10

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-input@17.1.8

## 6.0.9

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-portal@5.0.2
- @alfalab/core-components-input@17.1.7

## 6.0.8

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-input@17.1.6

## 6.0.7

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-input@17.1.5

## 6.0.6

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-input@17.1.4

## 6.0.5

### Patch Changes

<sup><time>06.03.2026</time></sup>

#### [#2102](https://github.com/core-ds/core-components/pull/2102)

##### Vars

- Удален файл `no-typography-index.css`

- Обновлены зависимости
    - @alfalab/core-components-input@17.1.3

## 6.0.4

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-input@17.1.2

## 6.0.3

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-input@17.1.1

## 6.0.2

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-input@17.1.0

## 6.0.1

### Patch Changes

<sup><time>05.02.2026</time></sup>

#### [#2047](https://github.com/core-ds/core-components/pull/2047)

- Корректная версия `alfasans`-пакетов в `package.json`

- Обновлены зависимости
    - @alfalab/core-components-input@17.0.1
    - @alfalab/core-components-portal@5.0.1

## 6.0.0

### Major Changes

<sup><time>04.02.2026</time></sup>

#### [#1638](https://github.com/core-ds/core-components/pull/1638)

##### Button

- Удален `view=link` и `view=ghost`, которые были помечены как `deprecated` в `core-components@45.x.x`
- Удален `view=filled`, который был помечен как `deprecated` в `core-components@21.x.x`
- Удалены буквенные размеры компонента, которые были отмечены как `deprecated` в `core-components@44.x.x` (замените `xxs, xs, s, m, l, xl` на `32, 40, 48, 56, 64, 72` соответственно)

<sup><time>04.02.2026</time></sup>

#### [#1685](https://github.com/core-ds/core-components/pull/1685)

##### FromControl

Удалены буквенные размеры компонента, которые были отмечены как `deprecated` в `core-components@44.x.x` (замените `s, m, l, xl` на `48, 56, 64, 72` соответственно)

<sup><time>04.02.2026</time></sup>

#### [#1975](https://github.com/core-ds/core-components/pull/1975)

##### Input

- Для `disabled` и `readOnly` состояний добавлено отображение иконки замка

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

- Обновлены зависимости
    - @alfalab/core-components-input@17.0.0
    - @alfalab/core-components-portal@5.0.0

## 5.0.5

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-input@16.0.5

## 5.0.4

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-input@16.0.4

## 5.0.3

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-input@16.0.3
    - @alfalab/core-components-portal@4.0.2

## 5.0.2

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-input@16.0.2

## 5.0.1

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-input@16.0.1
    - @alfalab/core-components-portal@4.0.1

## 5.0.0

### Major Changes

<sup><time>05.08.2025</time></sup>

#### [#1611](https://github.com/core-ds/core-components/pull/1611)

Обновлена сборка.

Добавлены пропущенные зависимости.

Синхронизированы версии зависимостей.

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-input@16.0.0
    - @alfalab/core-components-portal@4.0.0

## 4.2.20

### Patch Changes

- Обновлены зависимости
    - input@15.6.2
    - portal@3.3.10

## 4.2.19

### Patch Changes

- Обновлены зависимости
    - input@15.6.1
    - portal@3.3.9

## 4.2.18

### Patch Changes

- Обновлены зависимости
    - input@15.6.0

## 4.2.17

### Patch Changes

- Обновлены зависимости
    - input@15.5.5
    - portal@3.3.8

## 4.2.16

### Patch Changes

- Обновлены зависимости
    - input@15.5.4

## 4.2.15

### Patch Changes

- Обновлены зависимости
    - input@15.5.3

## 4.2.14

### Patch Changes

- Обновлены зависимости
    - input@15.5.2
    - portal@3.3.7

## 4.2.13

### Patch Changes

- Обновлены зависимости
    - input@15.5.1
    - portal@3.3.6

## 4.2.12

### Patch Changes

<sup><time>09.01.2025</time></sup>

### [#1461](https://github.com/core-ds/core-components/pull/1461)

- Обновление зависимостей

- Обновлены зависимости
    - input@15.5.0

## 4.2.11

### Patch Changes

<sup><time>26.12.2024</time></sup>

### [#1509](https://github.com/core-ds/core-components/pull/1509)

- Добавлено "sideEffects": false, чтобы бандлер лучше делал тришейк.

- Обновлены зависимости
    - input@15.4.0
    - portal@3.3.5

## 4.2.10

### Patch Changes

<sup><time>13.12.2024</time></sup>

### [#1478](https://github.com/core-ds/core-components/pull/1478)

- Вендор classnames обновлён 2.3.1 -> 2.5.1

- Обновлены зависимости
    - input@15.3.4

## 4.2.9

### Patch Changes

- Обновлены зависимости
    - input@15.3.3

## 4.2.8

### Patch Changes

- Обновлены зависимости
    - input@15.3.2

## 4.2.7

### Patch Changes

- Обновлены зависимости
    - input@15.3.1
    - portal@3.3.4

## 4.2.6

### Patch Changes

- Обновлены зависимости
    - input@15.3.0

## 4.2.5

### Patch Changes

- Обновлены зависимости
    - input@15.2.1

## 4.2.4

### Patch Changes

- Обновлены зависимости
    - input@15.2.0
    - portal@3.3.3

## 4.2.3

### Patch Changes

- Обновлены зависимости
    - input@15.1.3

## 4.2.2

### Patch Changes

- Обновлены зависимости
    - input@15.1.2

## 4.2.1

### Patch Changes

<sup><time>13.09.2024</time></sup>

### [#1370](https://github.com/core-ds/core-components/pull/1370)

- Заменили числовые значения на переменные отступов

- Обновлены зависимости
    - input@15.1.1
    - portal@3.3.2

## 4.2.0

### Minor Changes

<sup><time>10.09.2024</time></sup>

### [#1347](https://github.com/core-ds/core-components/pull/1347)

- Добавлена сборка moderncssm (ES2020, esm, сырые css-модули, отключен импорт базовых токенов)

### Patch Changes

- Обновлены зависимости
    - input@15.1.0

## 4.1.37

### Patch Changes

<sup><time>04.09.2024</time></sup>

### [#1349](https://github.com/core-ds/core-components/pull/1349)

- При событии `blur` для `view=default` будет очищаться запятая, если она является последним символом
- Для состояний `disabled` и `readOnly` исправлены цвета. Дробная часть числа будет окрашена в соответствие с целой частью числа
- Исправлены `inverted` цвета

- Обновлены зависимости
    - input@15.0.5

## 4.1.36

### Patch Changes

- Обновлены зависимости
    - input@15.0.4
    - portal@3.3.1

## 4.1.35

### Patch Changes

- Обновлены зависимости
    - input@15.0.3

## 4.1.34

### Patch Changes

- Обновлены зависимости
    - input@15.0.2

## 4.1.33

### Patch Changes

- Обновлены зависимости
    - input@15.0.1

## 4.1.32

### Patch Changes

- Обновлены зависимости
    - input@15.0.0

## 4.1.31

### Patch Changes

- Обновлены зависимости
    - portal@3.3.0
    - input@14.4.7

## 4.1.30

### Patch Changes

- Обновлены зависимости
    - input@14.4.6

## 4.1.29

### Patch Changes

- Обновлены зависимости
    - input@14.4.5
    - portal@3.2.1

## 4.1.28

### Patch Changes

- Обновлены зависимости
    - input@14.4.4

## 4.1.27

### Patch Changes

- Обновлены зависимости
    - input@14.4.3

## 4.1.26

### Patch Changes

- Обновлены зависимости
    - input@14.4.2

## 4.1.25

### Patch Changes

- Обновлены зависимости
    - input@14.4.1

## 4.1.24

### Patch Changes

- Обновлены зависимости
    - input@14.4.0

## 4.1.23

### Patch Changes

- Обновлены зависимости
    - input@14.3.3

## 4.1.22

### Patch Changes

- Обновлены зависимости
    - input@14.3.2

## 4.1.21

### Patch Changes

- Обновлены зависимости
    - input@14.3.1

## 4.1.20

### Patch Changes

- Обновлены зависимости
    - input@14.3.0

## 4.1.19

### Patch Changes

- Обновлены зависимости
    - input@14.2.0

## 4.1.18

### Patch Changes

- Обновлены зависимости
    - input@14.1.2

## 4.1.17

### Patch Changes

- Обновлены зависимости
    - input@14.1.1

## 4.1.16

### Patch Changes

- Обновлены зависимости
    - input@14.1.0

## 4.1.15

### Patch Changes

- Обновлены зависимости
    - input@14.0.1

## 4.1.14

### Patch Changes

- Обновлены зависимости
    - input@14.0.0

## 4.1.13

### Patch Changes

- Обновлены зависимости
    - input@13.0.2

## 4.1.12

### Patch Changes

- Обновлены зависимости
    - input@13.0.1

## 4.1.11

### Patch Changes

- Обновлены зависимости
    - input@13.0.0

## 4.1.10

### Patch Changes

- Обновлены зависимости
    - input@12.3.0

## 4.1.9

### Patch Changes

- Обновлены зависимости
    - input@12.2.1

## 4.1.8

### Patch Changes

### [#865](https://github.com/core-ds/core-components/pull/865)

- Добавлен атрибут translate="no". Без этого атрибута компонент ломается при включении перевода страницы

- Обновлены зависимости
    - input@12.2.0

## 4.1.7

### Patch Changes

- Обновлены зависимости
    - input@12.1.4

## 4.1.6

### Patch Changes

- Обновлены зависимости
    - input@12.1.3

## 4.1.5

### Patch Changes

- Обновлены зависимости
    - input@12.1.2

## 4.1.4

### Patch Changes

- Обновлены зависимости
    - input@12.1.1

## 4.1.3

### Patch Changes

- Обновлены зависимости
    - input@12.1.0

## 4.1.2

### Patch Changes

### [#806](https://github.com/core-ds/core-components/pull/806)

- Исправлен коллбек getPortalContainer

- Обновлены зависимости
    - input@12.0.2

## 4.1.1

### Patch Changes

- Обновлены зависимости
    - input@12.0.1

## 4.1.0

### Minor Changes

### [#713](https://github.com/core-ds/core-components/pull/713)

- Теперь каждый пакет публикуется с исходниками

### Patch Changes

- Обновлены зависимости
    - input@12.0.0
    - portal@3.2.0

## 4.0.33

### Patch Changes

### [#766](https://github.com/core-ds/core-components/pull/766)

- Удален скрипт отправки статистики (send-stats)

- Обновлены зависимости
    - input@11.1.18
    - portal@3.1.5

## 4.0.32

### Patch Changes

- Обновлены зависимости
    - input@11.1.17

## 4.0.31

### Patch Changes

- Обновлены зависимости
    - input@11.1.16

## 4.0.30

### Patch Changes

- Обновлены зависимости
    - input@11.1.15

## 4.0.29

### Patch Changes

- Обновлены зависимости
    - input@11.1.14

## 4.0.28

### Patch Changes

- Обновлены зависимости
    - input@11.1.13

## 4.0.27

### Patch Changes

- Обновлены зависимости
    - input@11.1.12

## 4.0.26

### Patch Changes

- Обновлены зависимости
    - input@11.1.11

## 4.0.25

### Patch Changes

- Обновлены зависимости
    - input@11.1.10

## 4.0.24

### Patch Changes

### [#588](https://github.com/core-ds/core-components/pull/588)

- Добавлен \_\_esModule в cjs экспорт

- Обновлены зависимости
    - input@11.1.9
    - portal@3.1.4

## 4.0.23

### Patch Changes

- Обновлены зависимости
    - input@11.1.8

## 4.0.22

### Patch Changes

### [#526](https://github.com/core-ds/core-components/pull/526)

- В зависимости добавлена библиотека tslib

- Обновлены зависимости
    - input@11.1.7
    - portal@3.1.3

## 4.0.21

### Patch Changes

- Обновлены зависимости
    - input@11.1.6

## 4.0.20

### Patch Changes

- Обновлены зависимости
    - input@11.1.5

## 4.0.19

### Patch Changes

- Обновлены зависимости
    - input@11.1.4

## 4.0.18

### Patch Changes

- Обновлены зависимости
    - input@11.1.3

## 4.0.17

### Patch Changes

- Обновлены зависимости
    - input@11.1.2

## 4.0.16

### Patch Changes

### [#418](https://github.com/core-ds/core-components/pull/418)

- Исправлена проблема с default-импортом в cjs форматах

- Обновлены зависимости
    - input@11.1.1
    - portal@3.1.2

## 4.0.15

### Patch Changes

- Обновлены зависимости
    - portal@3.1.1

## 4.0.14

### Patch Changes

- Обновлены зависимости
    - input@11.1.0

## 4.0.13

### Patch Changes

- Обновлены зависимости
    - input@11.0.2

## 4.0.12

### Patch Changes

### [#320](https://github.com/core-ds/core-components/pull/320)

- Скрыт нативный спиннер (стрелочки) у компонента Input при type='number'

- Обновлены зависимости
    - input@11.0.1

## 4.0.11

### Patch Changes

### [#286](https://github.com/core-ds/core-components/pull/286)

- Новые стили инпутов в теме default (все компоненты на основе FormControl, включая Select)
- Исправлен отступ до hint в SliderInput (уменьшился на 2px)<br />

- Обновлены зависимости
    - input@11.0.0

## 4.0.10

### Patch Changes

- Обновлены зависимости
    - portal@3.1.0
    - input@10.2.5

## 4.0.9

### Patch Changes

- @alfalab/core-components-input@10.2.4

## 4.0.8

### Patch Changes

- Updated dependencies [[#208](https://github.com/core-ds/core-components/pull/208)]
    - @alfalab/core-components-input@10.2.3

## 4.0.7

### Patch Changes

- Updated dependencies [[#189](https://github.com/core-ds/core-components/pull/189)]
    - @alfalab/core-components-input@10.2.2

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [4.0.6](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@4.0.5...@alfalab/core-components-with-suffix@4.0.6) (2022-09-13)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [4.0.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@4.0.4...@alfalab/core-components-with-suffix@4.0.5) (2022-09-12)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [4.0.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@4.0.3...@alfalab/core-components-with-suffix@4.0.4) (2022-09-02)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [4.0.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@4.0.2...@alfalab/core-components-with-suffix@4.0.3) (2022-08-31)

### Bug Fixes

- fixed missing css vars ([#227](https://github.com/core-ds/core-components/issues/227)) ([42912d3](https://github.com/core-ds/core-components/commit/42912d306657490e8c7f577cb53120767d503fcb))

## [4.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@4.0.1...@alfalab/core-components-with-suffix@4.0.2) (2022-08-29)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [4.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@4.0.0...@alfalab/core-components-with-suffix@4.0.1) (2022-08-19)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

# [4.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.4.2...@alfalab/core-components-with-suffix@4.0.0) (2022-08-17)

### Features

- removed dist directory in published packages ([#200](https://github.com/core-ds/core-components/issues/200)) ([8af8fee](https://github.com/core-ds/core-components/commit/8af8fee53ca0bd19fa2d1ca1422e0df23096e2c8))

### BREAKING CHANGES

- Изменена директория расположения индексных файлов в опубликованных пакетах (удалена
  директория dist)

## [3.4.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.4.1...@alfalab/core-components-with-suffix@3.4.2) (2022-08-17)

### Bug Fixes

- returned dist directory ([#199](https://github.com/core-ds/core-components/issues/199)) ([fabc15e](https://github.com/core-ds/core-components/commit/fabc15effa1457ca65ec7238206f1b1fc2a2a613))

## [3.4.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.4.0...@alfalab/core-components-with-suffix@3.4.1) (2022-08-11)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

# [3.4.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.3.4...@alfalab/core-components-with-suffix@3.4.0) (2022-08-04)

### Features

- react 18 support ([#159](https://github.com/core-ds/core-components/issues/159)) ([2e6693c](https://github.com/core-ds/core-components/commit/2e6693c62f534e333aadb7d3fff4ffd78ac84c63))

## [3.3.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.3.3...@alfalab/core-components-with-suffix@3.3.4) (2022-07-25)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [3.3.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.3.2...@alfalab/core-components-with-suffix@3.3.3) (2022-07-18)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [3.3.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.3.1...@alfalab/core-components-with-suffix@3.3.2) (2022-07-15)

### Bug Fixes

- bump packages version ([#153](https://github.com/core-ds/core-components/issues/153)) ([fd3e082](https://github.com/core-ds/core-components/commit/fd3e08205672129cdce04e1000c673f2cd9c10da))

## [3.3.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.3.0...@alfalab/core-components-with-suffix@3.3.1) (2022-07-14)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

# [3.3.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.2.7...@alfalab/core-components-with-suffix@3.3.0) (2022-06-28)

### Features

- circumflexus retrieval ([#57](https://github.com/core-ds/core-components/issues/57)) ([3820da8](https://github.com/core-ds/core-components/commit/3820da818bcdcbee6904c648b3e29c3c828fe202))

## [3.2.7](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.2.6...@alfalab/core-components-with-suffix@3.2.7) (2022-06-23)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [3.2.6](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.2.5...@alfalab/core-components-with-suffix@3.2.6) (2022-06-03)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

# [3.2.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.1.14...@alfalab/core-components-with-suffix@3.2.0) (2022-03-04)

### Features

- Исправить импорты в сторях. ([#998](https://github.com/core-ds/core-components/issues/998)) ([e6a654a](https://github.com/core-ds/core-components/commit/e6a654a0599451c7d149484cb61d8067eed083b7))

## [3.1.14](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.1.13...@alfalab/core-components-with-suffix@3.1.14) (2022-02-17)

### Bug Fixes

- imports for glyph icons ([#994](https://github.com/core-ds/core-components/issues/994)) ([8e807f2](https://github.com/core-ds/core-components/commit/8e807f26abf0f942fe8eadbd201caecb297b35dc))

## [3.1.13](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.1.12...@alfalab/core-components-with-suffix@3.1.13) (2022-02-15)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [3.1.12](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.1.11...@alfalab/core-components-with-suffix@3.1.12) (2022-02-09)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [3.1.11](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.1.10...@alfalab/core-components-with-suffix@3.1.11) (2022-02-03)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [3.1.10](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.1.9...@alfalab/core-components-with-suffix@3.1.10) (2022-02-02)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [3.1.9](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.1.8...@alfalab/core-components-with-suffix@3.1.9) (2021-12-29)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [3.1.8](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.1.7...@alfalab/core-components-with-suffix@3.1.8) (2021-12-14)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [3.1.7](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.1.6...@alfalab/core-components-with-suffix@3.1.7) (2021-12-08)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [3.1.6](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.1.5...@alfalab/core-components-with-suffix@3.1.6) (2021-12-08)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [3.1.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.1.4...@alfalab/core-components-with-suffix@3.1.5) (2021-12-08)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [3.1.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.1.3...@alfalab/core-components-with-suffix@3.1.4) (2021-11-26)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [3.1.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.1.2...@alfalab/core-components-with-suffix@3.1.3) (2021-11-16)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [3.1.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.1.1...@alfalab/core-components-with-suffix@3.1.2) (2021-10-15)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [3.1.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.1.0...@alfalab/core-components-with-suffix@3.1.1) (2021-10-11)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

# [3.1.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.0.8...@alfalab/core-components-with-suffix@3.1.0) (2021-09-14)

### Features

- change error type to ReactNode ([#825](https://github.com/core-ds/core-components/issues/825)) ([c6d95c1](https://github.com/core-ds/core-components/commit/c6d95c1c6239f2b2a3bf2c1639554d8500e794f3))

## [3.0.8](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.0.7...@alfalab/core-components-with-suffix@3.0.8) (2021-08-27)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [3.0.7](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.0.6...@alfalab/core-components-with-suffix@3.0.7) (2021-08-23)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [3.0.6](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.0.5...@alfalab/core-components-with-suffix@3.0.6) (2021-08-23)

### Bug Fixes

- **input:** smart error icon ([#746](https://github.com/core-ds/core-components/issues/746)) ([f1950d6](https://github.com/core-ds/core-components/commit/f1950d6d516d17d993f0865c10390b6301bb2707)), closes [#782](https://github.com/core-ds/core-components/issues/782)

## [3.0.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.0.4...@alfalab/core-components-with-suffix@3.0.5) (2021-08-11)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [3.0.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.0.3...@alfalab/core-components-with-suffix@3.0.4) (2021-08-04)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [3.0.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.0.2...@alfalab/core-components-with-suffix@3.0.3) (2021-07-23)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [3.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.0.1...@alfalab/core-components-with-suffix@3.0.2) (2021-07-19)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [3.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@3.0.0...@alfalab/core-components-with-suffix@3.0.1) (2021-07-09)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

# [3.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@2.4.19...@alfalab/core-components-with-suffix@3.0.0) (2021-07-08)

### Features

- upgrade storybook ([#696](https://github.com/core-ds/core-components/issues/696))

## [2.4.19](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@2.4.18...@alfalab/core-components-with-suffix@2.4.19) (2021-06-22)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [2.4.18](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@2.4.17...@alfalab/core-components-with-suffix@2.4.18) (2021-05-31)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [2.4.17](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@2.4.16...@alfalab/core-components-with-suffix@2.4.17) (2021-05-25)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [2.4.16](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@2.4.15...@alfalab/core-components-with-suffix@2.4.16) (2021-05-25)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [2.4.15](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@2.4.14...@alfalab/core-components-with-suffix@2.4.15) (2021-05-18)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [2.4.14](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@2.4.13...@alfalab/core-components-with-suffix@2.4.14) (2021-05-07)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [2.4.13](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@2.4.12...@alfalab/core-components-with-suffix@2.4.13) (2021-04-26)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [2.4.12](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@2.4.11...@alfalab/core-components-with-suffix@2.4.12) (2021-04-09)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [2.4.11](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@2.4.10...@alfalab/core-components-with-suffix@2.4.11) (2021-04-01)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [2.4.10](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@2.4.9...@alfalab/core-components-with-suffix@2.4.10) (2021-03-30)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [2.4.9](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@2.4.8...@alfalab/core-components-with-suffix@2.4.9) (2021-03-24)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [2.4.8](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@2.4.7...@alfalab/core-components-with-suffix@2.4.8) (2021-03-19)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [2.4.7](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@2.4.5...@alfalab/core-components-with-suffix@2.4.7) (2021-03-18)

### Bug Fixes

- one more sborka bug ([#579](https://github.com/core-ds/core-components/issues/579)) ([9fbe0be](https://github.com/core-ds/core-components/commit/9fbe0beca56ec5971de78b3f6cda25305b260efc))

## [2.4.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@2.4.3...@alfalab/core-components-with-suffix@2.4.5) (2021-03-16)

### Bug Fixes

- border-radius in packages ([781749e](https://github.com/core-ds/core-components/commit/781749ef38aefd5a6707ac56d2e297dce9f3e073))

## [2.4.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@2.4.2...@alfalab/core-components-with-suffix@2.4.3) (2021-03-15)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [2.4.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@2.4.1...@alfalab/core-components-with-suffix@2.4.2) (2021-03-14)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [2.4.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@2.4.0...@alfalab/core-components-with-suffix@2.4.1) (2021-03-10)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

# [2.4.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@2.3.6...@alfalab/core-components-with-suffix@2.4.0) (2021-03-04)

### Features

- **with-suffix:** xl size ([d2bb796](https://github.com/core-ds/core-components/commit/d2bb7967b6756f8b06b3484c7900ef7637b1c777))

## [2.3.6](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@2.3.5...@alfalab/core-components-with-suffix@2.3.6) (2021-03-03)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [2.3.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@2.3.4...@alfalab/core-components-with-suffix@2.3.5) (2021-03-03)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [2.3.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@2.3.3...@alfalab/core-components-with-suffix@2.3.4) (2021-03-03)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [2.3.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@2.3.2...@alfalab/core-components-with-suffix@2.3.3) (2021-02-20)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [2.3.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@2.3.1...@alfalab/core-components-with-suffix@2.3.2) (2021-02-19)

**Note:** Version bump only for package @alfalab/core-components-with-suffix

## [2.3.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-with-suffix@2.3.0...@alfalab/core-components-with-suffix@2.3.1) (2021-02-18)

### Bug Fixes

- update versions ([#525](https://github.com/core-ds/core-components/issues/525)) ([31b2e4c](https://github.com/core-ds/core-components/commit/31b2e4c92fde6e2b63a3391a4e053cd328e93e70))
