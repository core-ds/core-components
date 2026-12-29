# @alfalab/core-components-notification-manager

## 7.0.20

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-notification@9.0.20

## 7.0.19

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-notification@9.0.19

## 7.0.18

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-notification@9.0.18

## 7.0.17

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-notification@9.0.17

## 7.0.16

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-notification@9.0.16

## 7.0.15

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-notification@9.0.15

## 7.0.14

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-notification@9.0.14
- @alfalab/core-components-portal@5.0.7

## 7.0.13

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-notification@9.0.13
- @alfalab/core-components-portal@5.0.6

## 7.0.12

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-notification@9.0.12
- @alfalab/core-components-portal@5.0.5

## 7.0.11

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-notification@9.0.11
- @alfalab/core-components-portal@5.0.4

## 7.0.10

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-notification@9.0.10
- @alfalab/core-components-portal@5.0.3

## 7.0.9

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-notification@9.0.9

## 7.0.8

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-portal@5.0.2
- @alfalab/core-components-notification@9.0.8

## 7.0.7

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-notification@9.0.7

## 7.0.6

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-notification@9.0.6

## 7.0.5

### Patch Changes

<sup><time>10.04.2026</time></sup>

#### [#2152](https://github.com/core-ds/core-components/pull/2152)

##### NotificationManager

- Исправили некорректное отображение нескольких Notification внутри NotificationManager: уведомления больше не застревают за пределами экрана и корректно отображаются при одновременном показе.

- Обновлены зависимости
    - @alfalab/core-components-notification@9.0.5

## 7.0.4

### Patch Changes

<sup><time>06.03.2026</time></sup>

#### [#2102](https://github.com/core-ds/core-components/pull/2102)

##### Vars

- Удален файл `no-typography-index.css`

- Обновлены зависимости
    - @alfalab/core-components-notification@9.0.4

## 7.0.3

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-notification@9.0.3

## 7.0.2

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-notification@9.0.2

## 7.0.1

### Patch Changes

<sup><time>05.02.2026</time></sup>

#### [#2047](https://github.com/core-ds/core-components/pull/2047)

- Корректная версия `alfasans`-пакетов в `package.json`

- Обновлены зависимости
    - @alfalab/core-components-notification@9.0.1
    - @alfalab/core-components-portal@5.0.1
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

#### [#1851](https://github.com/core-ds/core-components/pull/1851)

##### PortalContext

- Удалён глобальный провайдер `PortalContext`, используйте вместо него актуальный пакет `@alfalab/core-components-config` ([инструкция](?path=/docs/portal--docs))

<sup><time>04.02.2026</time></sup>

#### [#1620](https://github.com/core-ds/core-components/pull/1620)

##### Shared

- Импорты browser и os утилит заменены с компаунд на атомарные

<sup><time>04.02.2026</time></sup>

#### [#1643](https://github.com/core-ds/core-components/pull/1643)

##### ToastPlate

- Удалены параметры `negative | positive | attention` для пропса badge, которые были помечены как `deprecated` в `core-components@45.x.x`
- Исправление экспорта модификатора dataTestId

<sup><time>04.02.2026</time></sup>

#### [#1989](https://github.com/core-ds/core-components/pull/1989)

- Добавлен вариант пакета со шрифтом `Alfa Interface Sans`

### Patch Changes

<sup><time>04.02.2026</time></sup>

#### [#1898](https://github.com/core-ds/core-components/pull/1898)

- Добавлена поддержка `React@19.0.0`

<sup><time>04.02.2026</time></sup>

#### [#1899](https://github.com/core-ds/core-components/pull/1899)

##### NotificationManager

- Исправлена ошибка `findDOMNode`

- Обновлены зависимости
    - @alfalab/core-components-notification@9.0.0
    - @alfalab/core-components-portal@5.0.0
    - @alfalab/core-components-stack-context@1.0.1
    - @alfalab/core-components-stack@7.0.0

## 6.0.5

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-notification@8.0.5

## 6.0.4

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-notification@8.0.4

## 6.0.3

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-notification@8.0.3

## 6.0.2

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-notification@8.0.2
    - @alfalab/core-components-portal@4.0.2

## 6.0.1

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-notification@8.0.1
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
    - @alfalab/core-components-notification@8.0.0
    - @alfalab/core-components-portal@4.0.0
    - @alfalab/core-components-stack@6.0.0
    - @alfalab/core-components-stack-context@1.0.0

## 5.8.13

### Patch Changes

- Обновлены зависимости
    - portal@3.3.10
    - notification@7.5.13

## 5.8.12

### Patch Changes

- Обновлены зависимости
    - portal@3.3.9
    - notification@7.5.12

## 5.8.11

### Patch Changes

- Обновлены зависимости
    - portal@3.3.8
    - notification@7.5.11

## 5.8.10

### Patch Changes

- Обновлены зависимости
    - notification@7.5.10

## 5.8.9

### Patch Changes

- Обновлены зависимости
    - notification@7.5.9

## 5.8.8

### Patch Changes

- Обновлены зависимости
    - portal@3.3.7
    - notification@7.5.8

## 5.8.7

### Patch Changes

- Обновлены зависимости
    - portal@3.3.6
    - notification@7.5.7

## 5.8.6

### Patch Changes

<sup><time>09.01.2025</time></sup>

### [#1461](https://github.com/core-ds/core-components/pull/1461)

- Обновление зависимостей

- Обновлены зависимости
    - notification@7.5.6

## 5.8.5

### Patch Changes

<sup><time>26.12.2024</time></sup>

### [#1509](https://github.com/core-ds/core-components/pull/1509)

- Добавлено "sideEffects": false, чтобы бандлер лучше делал тришейк.

- Обновлены зависимости
    - notification@7.5.5
    - portal@3.3.5

## 5.8.4

### Patch Changes

<sup><time>13.12.2024</time></sup>

### [#1478](https://github.com/core-ds/core-components/pull/1478)

- Вендор classnames обновлён 2.3.1 -> 2.5.1

- Обновлены зависимости
    - notification@7.5.4
    - stack@5.0.1

## 5.8.3

### Patch Changes

- Обновлены зависимости
    - notification@7.5.3

## 5.8.2

### Patch Changes

- Обновлены зависимости
    - notification@7.5.2

## 5.8.1

### Patch Changes

- Обновлены зависимости
    - portal@3.3.4
    - notification@7.5.1

## 5.8.0

### Minor Changes

<sup><time>24.10.2024</time></sup>

### [#1387](https://github.com/core-ds/core-components/pull/1387)

- Обновление темы corp

### Patch Changes

- Обновлены зависимости
    - notification@7.5.0

## 5.7.1

### Patch Changes

- Обновлены зависимости
    - portal@3.3.3
    - notification@7.4.1

## 5.7.0

### Minor Changes

<sup><time>20.09.2024</time></sup>

### [#1386](https://github.com/core-ds/core-components/pull/1386)

- Откат обновления темизации corp из версии 47.16.0

### Patch Changes

- Обновлены зависимости
    - notification@7.4.0

## 5.6.1

### Patch Changes

- Обновлены зависимости
    - notification@7.3.1

## 5.6.0

### Minor Changes

<sup><time>13.09.2024</time></sup>

### [#1360](https://github.com/core-ds/core-components/pull/1360)

- Обновление темы corp

### Patch Changes

<sup><time>13.09.2024</time></sup>

### [#1370](https://github.com/core-ds/core-components/pull/1370)

- Заменили числовые значения на переменные отступов

- Обновлены зависимости
    - notification@7.3.0
    - portal@3.3.2

## 5.5.0

### Minor Changes

<sup><time>10.09.2024</time></sup>

### [#1347](https://github.com/core-ds/core-components/pull/1347)

- Добавлена сборка moderncssm (ES2020, esm, сырые css-модули, отключен импорт базовых токенов)

### Patch Changes

- Обновлены зависимости
    - notification@7.2.0

## 5.4.12

### Patch Changes

<sup><time>04.09.2024</time></sup>

### [#1355](https://github.com/core-ds/core-components/pull/1355)

- Обновлены наименования переменных отступов

- Обновлены зависимости
    - notification@7.1.4

## 5.4.11

### Patch Changes

- Обновлены зависимости
    - notification@7.1.3

## 5.4.10

### Patch Changes

- Обновлены зависимости
    - portal@3.3.1
    - notification@7.1.2

## 5.4.9

### Patch Changes

- Обновлены зависимости
    - notification@7.1.1

## 5.4.8

### Patch Changes

- Обновлены зависимости
    - notification@7.1.0

## 5.4.7

### Patch Changes

<sup><time>28.06.2024</time></sup>

### [#1207](https://github.com/core-ds/core-components/pull/1207)

- При взаимодействии нескольких компонентов-модулей, которые включают в себя core-components, React Context создает несколько экземпляров, что приводит к потере z-index. Для решения этой проблемы контекст компонента `Stack` вынесен в глобальную библиотеку.

- Обновлены зависимости
    - notification@7.0.5
    - stack@5.0.0

## 5.4.6

### Patch Changes

- Обновлены зависимости
    - portal@3.3.0
    - notification@7.0.4

## 5.4.5

### Patch Changes

- Обновлены зависимости
    - notification@7.0.3

## 5.4.4

### Patch Changes

<sup><time>14.06.2024</time></sup>

### [#1235](https://github.com/core-ds/core-components/pull/1235)

- Добавлен параметр displayName для корректного отображения компонентов в React Devtools

- Обновлены зависимости
    - notification@7.0.2
    - portal@3.2.1

## 5.4.3

### Patch Changes

- Обновлены зависимости
    - notification@7.0.1

## 5.4.2

### Patch Changes

- Обновлены зависимости
    - notification@7.0.0

## 5.4.1

### Patch Changes

- Обновлены зависимости
    - notification@6.2.21

## 5.4.0

### Minor Changes

<sup><time>19.04.2024</time></sup>

### [#1169](https://github.com/core-ds/core-components/pull/1169)

- Добавлено свойство offset, которое определяет отступ от верхнего края

### Patch Changes

- Обновлены зависимости
    - notification@6.2.20

## 5.3.19

### Patch Changes

- Обновлены зависимости
    - notification@6.2.19

## 5.3.18

### Patch Changes

- Обновлены зависимости
    - notification@6.2.18

## 5.3.17

### Patch Changes

- Обновлены зависимости
    - notification@6.2.17

## 5.3.16

### Patch Changes

- Обновлены зависимости
    - notification@6.2.16

## 5.3.15

### Patch Changes

- Обновлены зависимости
    - notification@6.2.15

## 5.3.14

### Patch Changes

- Обновлены зависимости
    - notification@6.2.14

## 5.3.13

### Patch Changes

- Обновлены зависимости
    - notification@6.2.13

## 5.3.12

### Patch Changes

- Обновлены зависимости
    - notification@6.2.12

## 5.3.11

### Patch Changes

- Обновлены зависимости
    - notification@6.2.11

## 5.3.10

### Patch Changes

- Обновлены зависимости
    - notification@6.2.10

## 5.3.9

### Patch Changes

### [#948](https://github.com/core-ds/core-components/pull/948)

- Исправлена анимация появления нотификации

- Обновлены зависимости
    - notification@6.2.9

## 5.3.8

### Patch Changes

- Обновлены зависимости
    - notification@6.2.8

## 5.3.7

### Patch Changes

- Обновлены зависимости
    - notification@6.2.7

## 5.3.6

### Patch Changes

- Обновлены зависимости
    - notification@6.2.6

## 5.3.5

### Patch Changes

- Обновлены зависимости
    - notification@6.2.5

## 5.3.4

### Patch Changes

- Обновлены зависимости
    - notification@6.2.4

## 5.3.3

### Patch Changes

- Обновлены зависимости
    - notification@6.2.3

## 5.3.2

### Patch Changes

- Обновлены зависимости
    - notification@6.2.2

## 5.3.1

### Patch Changes

- Обновлены зависимости
    - notification@6.2.1

## 5.3.0

### Minor Changes

### [#713](https://github.com/core-ds/core-components/pull/713)

- Теперь каждый пакет публикуется с исходниками

### Patch Changes

- Обновлены зависимости
    - notification@6.2.0
    - portal@3.2.0
    - stack@4.1.0

## 5.2.9

### Patch Changes

### [#766](https://github.com/core-ds/core-components/pull/766)

- Удален скрипт отправки статистики (send-stats)

- Обновлены зависимости
    - notification@6.1.27
    - portal@3.1.5

## 5.2.8

### Patch Changes

- Обновлены зависимости
    - notification@6.1.26

## 5.2.7

### Patch Changes

- Обновлены зависимости
    - notification@6.1.25

## 5.2.6

### Patch Changes

- Обновлены зависимости
    - notification@6.1.24

## 5.2.5

### Patch Changes

- Обновлены зависимости
    - notification@6.1.23

## 5.2.4

### Patch Changes

- Обновлены зависимости
    - notification@6.1.22

## 5.2.3

### Patch Changes

- Обновлены зависимости
    - notification@6.1.21

## 5.2.2

### Patch Changes

- Обновлены зависимости
    - notification@6.1.20

## 5.2.1

### Patch Changes

- Обновлены зависимости
    - notification@6.1.19

## 5.2.0

### Minor Changes

### [#614](https://github.com/core-ds/core-components/pull/614)

- Добавлен новый необязательный prop container для прокидывания в компонент Portal

## 5.1.19

### Patch Changes

### [#588](https://github.com/core-ds/core-components/pull/588)

- Добавлен \_\_esModule в cjs экспорт

- Обновлены зависимости
    - notification@6.1.18
    - portal@3.1.4
    - stack@4.0.4

## 5.1.18

### Patch Changes

- Обновлены зависимости
    - notification@6.1.17

## 5.1.17

### Patch Changes

- Обновлены зависимости
    - notification@6.1.16

## 5.1.16

### Patch Changes

### [#526](https://github.com/core-ds/core-components/pull/526)

- В зависимости добавлена библиотека tslib

- Обновлены зависимости
    - notification@6.1.15
    - portal@3.1.3
    - stack@4.0.3

## 5.1.15

### Patch Changes

- Обновлены зависимости
    - notification@6.1.14

## 5.1.14

### Patch Changes

- Обновлены зависимости
    - notification@6.1.13

## 5.1.13

### Patch Changes

### [#470](https://github.com/core-ds/core-components/pull/470)

- Обновлена версия react-transition-group

## 5.1.12

### Patch Changes

- Обновлены зависимости
    - notification@6.1.12

## 5.1.11

### Patch Changes

- Обновлены зависимости
    - notification@6.1.11

## 5.1.10

### Patch Changes

- Обновлены зависимости
    - notification@6.1.10

## 5.1.9

### Patch Changes

### [#418](https://github.com/core-ds/core-components/pull/418)

- Исправлена проблема с default-импортом в cjs форматах

- Обновлены зависимости
    - notification@6.1.9
    - portal@3.1.2
    - stack@4.0.2

## 5.1.8

### Patch Changes

- Обновлены зависимости
    - portal@3.1.1
    - notification@6.1.8

## 5.1.7

### Patch Changes

- Обновлены зависимости
    - notification@6.1.7

## 5.1.6

### Patch Changes

- Обновлены зависимости
    - notification@6.1.6

## 5.1.5

### Patch Changes

- Обновлены зависимости
    - notification@6.1.5

## 5.1.4

### Patch Changes

- Обновлены зависимости
    - portal@3.1.0
    - notification@6.1.4

## 5.1.3

### Patch Changes

- @alfalab/core-components-notification@6.1.3

## 5.1.2

### Patch Changes

- @alfalab/core-components-notification@6.1.2

## 5.1.1

### Patch Changes

- @alfalab/core-components-notification@6.1.1

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [5.1.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@5.0.3...@alfalab/core-components-notification-manager@5.1.0) (2022-09-12)

### Features

- **toast-plate:** added inverted views ([#243](https://github.com/core-ds/core-components/issues/243)) ([a527d15](https://github.com/core-ds/core-components/commit/a527d152ab0705b429180ffe009886ff8920686a))

## [5.0.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@5.0.2...@alfalab/core-components-notification-manager@5.0.3) (2022-09-02)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [5.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@5.0.1...@alfalab/core-components-notification-manager@5.0.2) (2022-08-31)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [5.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@5.0.0...@alfalab/core-components-notification-manager@5.0.1) (2022-08-19)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

# [5.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.3.2...@alfalab/core-components-notification-manager@5.0.0) (2022-08-17)

### Features

- removed dist directory in published packages ([#200](https://github.com/core-ds/core-components/issues/200)) ([8af8fee](https://github.com/core-ds/core-components/commit/8af8fee53ca0bd19fa2d1ca1422e0df23096e2c8))

### BREAKING CHANGES

- Изменена директория расположения индексных файлов в опубликованных пакетах (удалена
  директория dist)

## [4.3.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.3.1...@alfalab/core-components-notification-manager@4.3.2) (2022-08-17)

### Bug Fixes

- returned dist directory ([#199](https://github.com/core-ds/core-components/issues/199)) ([fabc15e](https://github.com/core-ds/core-components/commit/fabc15effa1457ca65ec7238206f1b1fc2a2a613))

## [4.3.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.3.0...@alfalab/core-components-notification-manager@4.3.1) (2022-08-11)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

# [4.3.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.2.3...@alfalab/core-components-notification-manager@4.3.0) (2022-08-04)

### Features

- react 18 support ([#159](https://github.com/core-ds/core-components/issues/159)) ([2e6693c](https://github.com/core-ds/core-components/commit/2e6693c62f534e333aadb7d3fff4ffd78ac84c63))

## [4.2.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.2.2...@alfalab/core-components-notification-manager@4.2.3) (2022-07-18)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [4.2.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.2.1...@alfalab/core-components-notification-manager@4.2.2) (2022-07-15)

### Bug Fixes

- bump packages version ([#153](https://github.com/core-ds/core-components/issues/153)) ([fd3e082](https://github.com/core-ds/core-components/commit/fd3e08205672129cdce04e1000c673f2cd9c10da))

## [4.2.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.2.0...@alfalab/core-components-notification-manager@4.2.1) (2022-07-14)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

# [4.2.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.1.10...@alfalab/core-components-notification-manager@4.2.0) (2022-06-28)

### Features

- circumflexus retrieval ([#57](https://github.com/core-ds/core-components/issues/57)) ([3820da8](https://github.com/core-ds/core-components/commit/3820da818bcdcbee6904c648b3e29c3c828fe202))

## [4.1.10](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.1.9...@alfalab/core-components-notification-manager@4.1.10) (2022-06-24)

### Bug Fixes

- **icon-button:** fix disabled colors ([#104](https://github.com/core-ds/core-components/issues/104)) ([3f03849](https://github.com/core-ds/core-components/commit/3f038495bb63f72cd81ceeedbe55b52119581d57))

## [4.1.9](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.1.8...@alfalab/core-components-notification-manager@4.1.9) (2022-06-23)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [4.1.8](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.1.7...@alfalab/core-components-notification-manager@4.1.8) (2022-06-20)

### Bug Fixes

- **icon-button:** fix loading ([#105](https://github.com/core-ds/core-components/issues/105)) ([0b133f0](https://github.com/core-ds/core-components/commit/0b133f042e86702ec2861915f2cdbcdbad9ca905))

## [4.1.7](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.1.6...@alfalab/core-components-notification-manager@4.1.7) (2022-06-03)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

# [4.1.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.0.18...@alfalab/core-components-notification-manager@4.1.0) (2022-03-04)

### Features

- Исправить импорты в сторях. ([#998](https://github.com/core-ds/core-components/issues/998)) ([e6a654a](https://github.com/core-ds/core-components/commit/e6a654a0599451c7d149484cb61d8067eed083b7))

## [4.0.18](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.0.17...@alfalab/core-components-notification-manager@4.0.18) (2022-02-17)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [4.0.17](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.0.16...@alfalab/core-components-notification-manager@4.0.17) (2022-02-15)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [4.0.16](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.0.15...@alfalab/core-components-notification-manager@4.0.16) (2022-02-09)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [4.0.15](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.0.14...@alfalab/core-components-notification-manager@4.0.15) (2022-02-03)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [4.0.14](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.0.13...@alfalab/core-components-notification-manager@4.0.14) (2022-02-02)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [4.0.13](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.0.12...@alfalab/core-components-notification-manager@4.0.13) (2021-12-29)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [4.0.12](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.0.11...@alfalab/core-components-notification-manager@4.0.12) (2021-12-14)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [4.0.11](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.0.10...@alfalab/core-components-notification-manager@4.0.11) (2021-12-08)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [4.0.10](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.0.9...@alfalab/core-components-notification-manager@4.0.10) (2021-12-01)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [4.0.9](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.0.8...@alfalab/core-components-notification-manager@4.0.9) (2021-11-26)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [4.0.8](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.0.7...@alfalab/core-components-notification-manager@4.0.8) (2021-11-16)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [4.0.7](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.0.6...@alfalab/core-components-notification-manager@4.0.7) (2021-10-25)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [4.0.6](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.0.5...@alfalab/core-components-notification-manager@4.0.6) (2021-09-14)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [4.0.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.0.4...@alfalab/core-components-notification-manager@4.0.5) (2021-08-27)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [4.0.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.0.3...@alfalab/core-components-notification-manager@4.0.4) (2021-08-04)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [4.0.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.0.2...@alfalab/core-components-notification-manager@4.0.3) (2021-07-23)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [4.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.0.1...@alfalab/core-components-notification-manager@4.0.2) (2021-07-19)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [4.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@4.0.0...@alfalab/core-components-notification-manager@4.0.1) (2021-07-09)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

# [4.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@3.0.2...@alfalab/core-components-notification-manager@4.0.0) (2021-07-08)

### Features

- upgrade storybook ([#696](https://github.com/core-ds/core-components/issues/696))

## [3.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@3.0.1...@alfalab/core-components-notification-manager@3.0.2) (2021-06-22)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [3.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@3.0.0...@alfalab/core-components-notification-manager@3.0.1) (2021-05-31)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

# [3.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@2.0.5...@alfalab/core-components-notification-manager@3.0.0) (2021-05-25)

### Features

- **button:** add inverted ([#649](https://github.com/core-ds/core-components/issues/649)) ([be321b0](https://github.com/core-ds/core-components/commit/be321b07e99d20824138ad65141f3fbed1b6e315)), closes [#658](https://github.com/core-ds/core-components/issues/658) [#657](https://github.com/core-ds/core-components/issues/657)

### BREAKING CHANGES

- **button:** remove inverted themes

## [2.0.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@2.0.4...@alfalab/core-components-notification-manager@2.0.5) (2021-05-25)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [2.0.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@2.0.3...@alfalab/core-components-notification-manager@2.0.4) (2021-05-18)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [2.0.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@2.0.2...@alfalab/core-components-notification-manager@2.0.3) (2021-05-07)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [2.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@2.0.1...@alfalab/core-components-notification-manager@2.0.2) (2021-05-05)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [2.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@2.0.0...@alfalab/core-components-notification-manager@2.0.1) (2021-05-04)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

# [2.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@1.2.0...@alfalab/core-components-notification-manager@2.0.0) (2021-04-26)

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

# [1.2.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@1.1.3...@alfalab/core-components-notification-manager@1.2.0) (2021-04-26)

### Features

- **vars:** fresh colors ([10907ec](https://github.com/core-ds/core-components/commit/10907eca0f5556795529a90b41d2bc663ea01dfe))

## [1.1.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@1.1.2...@alfalab/core-components-notification-manager@1.1.3) (2021-04-01)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [1.1.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@1.1.1...@alfalab/core-components-notification-manager@1.1.2) (2021-03-30)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

## [1.1.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification-manager@1.1.0...@alfalab/core-components-notification-manager@1.1.1) (2021-03-30)

**Note:** Version bump only for package @alfalab/core-components-notification-manager

# 1.1.0 (2021-03-24)

### Features

- **notification-manager:** add component ([#565](https://github.com/core-ds/core-components/issues/565)) ([ad6ffab](https://github.com/core-ds/core-components/commit/ad6ffabb0f9665cd453b862279e96b7a1a6f359b))
