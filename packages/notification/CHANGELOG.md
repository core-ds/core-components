# @alfalab/core-components-notification

## 9.0.20

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-toast-plate@9.1.14

## 9.0.19

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-toast-plate@9.1.13

## 9.0.18

### Patch Changes

<sup><time>04.12.2026</time></sup>

#### [#2483](https://github.com/core-ds/core-components/pull/2483)

##### Notification

- Исправлено направление анимации появления уведомления с `position="bottom"` на мобильных устройствах

## 9.0.17

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-toast-plate@9.1.12

## 9.0.16

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-toast-plate@9.1.11

## 9.0.15

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-toast-plate@9.1.10

## 9.0.14

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.4.0
- @alfalab/core-components-toast-plate@9.1.9
- @alfalab/core-components-portal@5.0.7

## 9.0.13

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.3.0
- @alfalab/core-components-portal@5.0.6
- @alfalab/core-components-toast-plate@9.1.8

## 9.0.12

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.4
- @alfalab/core-components-portal@5.0.5
- @alfalab/core-components-toast-plate@9.1.7

## 9.0.11

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.3
- @alfalab/core-components-portal@5.0.4
- @alfalab/core-components-toast-plate@9.1.6

## 9.0.10

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.2
- @alfalab/core-components-portal@5.0.3
- @alfalab/core-components-toast-plate@9.1.5

## 9.0.9

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-toast-plate@9.1.4

## 9.0.8

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-portal@5.0.2
- @alfalab/core-components-shared@2.2.1
- @alfalab/core-components-toast-plate@9.1.3

## 9.0.7

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.0
- @alfalab/core-components-toast-plate@9.1.2

## 9.0.6

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-toast-plate@9.1.1

## 9.0.5

### Patch Changes

<sup><time>10.04.2026</time></sup>

#### [#2156](https://github.com/core-ds/core-components/pull/2156)

##### Notification

- Исправлены внутренние отступы между элементами компонента
- Убран разделить для кнопки "закрыть"

- Обновлены зависимости
    - @alfalab/core-components-toast-plate@9.1.0

## 9.0.4

### Patch Changes

<sup><time>06.03.2026</time></sup>

#### [#2102](https://github.com/core-ds/core-components/pull/2102)

##### Vars

- Удален файл `no-typography-index.css`

- Обновлены зависимости
    - @alfalab/core-components-toast-plate@9.0.4
    - @alfalab/core-components-shared@2.1.1

## 9.0.3

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-toast-plate@9.0.3

## 9.0.2

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-shared@2.1.0
    - @alfalab/core-components-toast-plate@9.0.2

## 9.0.1

### Patch Changes

<sup><time>05.02.2026</time></sup>

#### [#2047](https://github.com/core-ds/core-components/pull/2047)

- Корректная версия `alfasans`-пакетов в `package.json`

- Обновлены зависимости
    - @alfalab/core-components-portal@5.0.1
    - @alfalab/core-components-shared@2.0.1
    - @alfalab/core-components-stack@7.0.1
    - @alfalab/core-components-toast-plate@9.0.1

## 9.0.0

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

### Minor Changes

<sup><time>04.02.2026</time></sup>

#### [#1899](https://github.com/core-ds/core-components/pull/1899)

##### Notification

- Добавлен пропс `containerRef`, для получения ссылки на контейнер компонента

### Patch Changes

<sup><time>04.02.2026</time></sup>

#### [#1898](https://github.com/core-ds/core-components/pull/1898)

- Добавлена поддержка `React@19.0.0`

- Обновлены зависимости
    - @alfalab/core-components-toast-plate@9.0.0
    - @alfalab/core-components-portal@5.0.0
    - @alfalab/core-components-stack-context@1.0.1
    - @alfalab/core-components-shared@2.0.0
    - @alfalab/core-components-stack@7.0.0

## 8.0.5

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-toast-plate@8.0.5

## 8.0.4

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-toast-plate@8.0.4

## 8.0.3

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-toast-plate@8.0.3

## 8.0.2

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-shared@1.1.1
    - @alfalab/core-components-portal@4.0.2
    - @alfalab/core-components-toast-plate@8.0.2

## 8.0.1

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-toast-plate@8.0.1
    - @alfalab/core-components-shared@1.1.0
    - @alfalab/core-components-portal@4.0.1

## 8.0.0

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
    - @alfalab/core-components-toast-plate@8.0.0

## 7.5.13

### Patch Changes

- Обновлены зависимости
    - portal@3.3.10
    - toast-plate@7.3.14

## 7.5.12

### Patch Changes

- Обновлены зависимости
    - portal@3.3.9
    - toast-plate@7.3.13

## 7.5.11

### Patch Changes

- Обновлены зависимости
    - portal@3.3.8
    - toast-plate@7.3.12

## 7.5.10

### Patch Changes

- Обновлены зависимости
    - toast-plate@7.3.11

## 7.5.9

### Patch Changes

- Обновлены зависимости
    - toast-plate@7.3.10

## 7.5.8

### Patch Changes

- Обновлены зависимости
    - portal@3.3.7
    - toast-plate@7.3.9

## 7.5.7

### Patch Changes

- Обновлены зависимости
    - portal@3.3.6
    - toast-plate@7.3.8

## 7.5.6

### Patch Changes

<sup><time>09.01.2025</time></sup>

### [#1461](https://github.com/core-ds/core-components/pull/1461)

- Обновление зависимостей

- Обновлены зависимости
    - toast-plate@7.3.7

## 7.5.5

### Patch Changes

<sup><time>26.12.2024</time></sup>

### [#1509](https://github.com/core-ds/core-components/pull/1509)

- Добавлено "sideEffects": false, чтобы бандлер лучше делал тришейк.

- Обновлены зависимости
    - portal@3.3.5
    - toast-plate@7.3.6

## 7.5.4

### Patch Changes

<sup><time>13.12.2024</time></sup>

### [#1478](https://github.com/core-ds/core-components/pull/1478)

- Вендор classnames обновлён 2.3.1 -> 2.5.1

- Обновлены зависимости
    - toast-plate@7.3.5
    - stack@5.0.1

## 7.5.3

### Patch Changes

- Обновлены зависимости
    - toast-plate@7.3.4

## 7.5.2

### Patch Changes

- Обновлены зависимости
    - toast-plate@7.3.3

## 7.5.1

### Patch Changes

- Обновлены зависимости
    - portal@3.3.4
    - toast-plate@7.3.2

## 7.5.0

### Minor Changes

<sup><time>24.10.2024</time></sup>

### [#1387](https://github.com/core-ds/core-components/pull/1387)

- Обновление темы corp

### Patch Changes

- Обновлены зависимости
    - toast-plate@7.3.1

## 7.4.1

### Patch Changes

- Обновлены зависимости
    - toast-plate@7.3.0
    - portal@3.3.3

## 7.4.0

### Minor Changes

<sup><time>20.09.2024</time></sup>

### [#1386](https://github.com/core-ds/core-components/pull/1386)

- Откат обновления темизации corp из версии 47.16.0

### Patch Changes

- Обновлены зависимости
    - toast-plate@7.2.3

## 7.3.1

### Patch Changes

- Обновлены зависимости
    - toast-plate@7.2.2

## 7.3.0

### Minor Changes

<sup><time>13.09.2024</time></sup>

### [#1360](https://github.com/core-ds/core-components/pull/1360)

- Обновление темы corp

### Patch Changes

<sup><time>13.09.2024</time></sup>

### [#1365](https://github.com/core-ds/core-components/pull/1365)

- Добавили возможность импортировать функцию getNotificationTestIds из @alfalab/core-components/notification/shared

<sup><time>13.09.2024</time></sup>

### [#1370](https://github.com/core-ds/core-components/pull/1370)

- Заменили числовые значения на переменные отступов

- Обновлены зависимости
    - toast-plate@7.2.1
    - portal@3.3.2

## 7.2.0

### Minor Changes

<sup><time>10.09.2024</time></sup>

### [#1347](https://github.com/core-ds/core-components/pull/1347)

- Добавлена сборка moderncssm (ES2020, esm, сырые css-модули, отключен импорт базовых токенов)

### Patch Changes

- Обновлены зависимости
    - toast-plate@7.2.0

## 7.1.4

### Patch Changes

<sup><time>04.09.2024</time></sup>

### [#1355](https://github.com/core-ds/core-components/pull/1355)

- Обновлены наименования переменных отступов

- Обновлены зависимости
    - toast-plate@7.1.3

## 7.1.3

### Patch Changes

- Обновлены зависимости
    - toast-plate@7.1.2

## 7.1.2

### Patch Changes

- Обновлены зависимости
    - portal@3.3.1
    - toast-plate@7.1.1

## 7.1.1

### Patch Changes

- Обновлены зависимости
    - toast-plate@7.1.0

## 7.1.0

### Minor Changes

<sup><time>05.07.2024</time></sup>

### [#1278](https://github.com/core-ds/core-components/pull/1278)

- Добавлено новое свойство position, отвечающее за позиционирование компонента от верхнего или нижнего края экрана

### Patch Changes

- Обновлены зависимости
    - toast-plate@7.0.5

## 7.0.5

### Patch Changes

<sup><time>28.06.2024</time></sup>

### [#1207](https://github.com/core-ds/core-components/pull/1207)

- При взаимодействии нескольких компонентов-модулей, которые включают в себя core-components, React Context создает несколько экземпляров, что приводит к потере z-index. Для решения этой проблемы контекст компонента `Stack` вынесен в глобальную библиотеку.

- Обновлены зависимости
    - stack@5.0.0

## 7.0.4

### Patch Changes

- Обновлены зависимости
    - portal@3.3.0
    - toast-plate@7.0.4

## 7.0.3

### Patch Changes

- Обновлены зависимости
    - toast-plate@7.0.3

## 7.0.2

### Patch Changes

<sup><time>14.06.2024</time></sup>

### [#1235](https://github.com/core-ds/core-components/pull/1235)

- Добавлен параметр displayName для корректного отображения компонентов в React Devtools

- Обновлены зависимости
    - portal@3.2.1
    - toast-plate@7.0.2

## 7.0.1

### Patch Changes

- Обновлены зависимости
    - toast-plate@7.0.1

## 7.0.0

### Major Changes

<sup><time>28.05.2024</time></sup>

### [#1158](https://github.com/core-ds/core-components/pull/1158)

- В toast-plate компоненте badge заменен на status-badge
- Добавлена возможность принимать кастомные иконки для status-badge

## Миграция для toast-plate компонента

- Добавлены изменения в пропс getBadgeIcons. Теперь он будет принимать объект в виде:

```
{
  'positive-checkmark': {
      24: AScoresCircleMIcon,
  },
  'negative-cross': {
    ...
  },
}
```

- `'negative' | 'positive' | 'attention'` - `@deprеcated`
  Их по-прежнему можно передавать в пропс `badge` (компоненты toast, toast-plate, notification), под капотом они автоматически преобразуютеся в `'negative-cross' | 'positive-checkmark' | 'attention-alert'` соответственно

### Patch Changes

- Обновлены зависимости
    - toast-plate@7.0.0

## 6.2.21

### Patch Changes

- Обновлены зависимости
    - toast-plate@6.3.7

## 6.2.20

### Patch Changes

- Обновлены зависимости
    - toast-plate@6.3.6

## 6.2.19

### Patch Changes

- Обновлены зависимости
    - toast-plate@6.3.5

## 6.2.18

### Patch Changes

- Обновлены зависимости
    - toast-plate@6.3.4

## 6.2.17

### Patch Changes

- Обновлены зависимости
    - toast-plate@6.3.3

## 6.2.16

### Patch Changes

- Обновлены зависимости
    - toast-plate@6.3.2

## 6.2.15

### Patch Changes

- Обновлены зависимости
    - toast-plate@6.3.1

## 6.2.14

### Patch Changes

- Обновлены зависимости
    - toast-plate@6.3.0

## 6.2.13

### Patch Changes

- Обновлены зависимости
    - toast-plate@6.2.0

## 6.2.12

### Patch Changes

- Обновлены зависимости
    - toast-plate@6.1.3

## 6.2.11

### Patch Changes

- Обновлены зависимости
    - toast-plate@6.1.2

## 6.2.10

### Patch Changes

- Обновлены зависимости
    - toast-plate@6.1.1

## 6.2.9

### Patch Changes

- Обновлены зависимости
    - toast-plate@6.1.0

## 6.2.8

### Patch Changes

- Обновлены зависимости
    - toast-plate@6.0.7

## 6.2.7

### Patch Changes

- Обновлены зависимости
    - toast-plate@6.0.6

## 6.2.6

### Patch Changes

- Обновлены зависимости
    - toast-plate@6.0.5

## 6.2.5

### Patch Changes

- Обновлены зависимости
    - toast-plate@6.0.4

## 6.2.4

### Patch Changes

- Обновлены зависимости
    - toast-plate@6.0.3

## 6.2.3

### Patch Changes

### [#812](https://github.com/core-ds/core-components/pull/812)

- fix: increased css specificity

## 6.2.2

### Patch Changes

- Обновлены зависимости
    - toast-plate@6.0.2

## 6.2.1

### Patch Changes

- Обновлены зависимости
    - toast-plate@6.0.1

## 6.2.0

### Minor Changes

### [#713](https://github.com/core-ds/core-components/pull/713)

- Теперь каждый пакет публикуется с исходниками

### Patch Changes

- Обновлены зависимости
    - toast-plate@6.0.0
    - portal@3.2.0
    - stack@4.1.0

## 6.1.27

### Patch Changes

### [#766](https://github.com/core-ds/core-components/pull/766)

- Удален скрипт отправки статистики (send-stats)

- Обновлены зависимости
    - portal@3.1.5
    - toast-plate@5.1.24

## 6.1.26

### Patch Changes

- Обновлены зависимости
    - toast-plate@5.1.23

## 6.1.25

### Patch Changes

- Обновлены зависимости
    - toast-plate@5.1.22

## 6.1.24

### Patch Changes

- Обновлены зависимости
    - toast-plate@5.1.21

## 6.1.23

### Patch Changes

- Обновлены зависимости
    - toast-plate@5.1.20

## 6.1.22

### Patch Changes

- Обновлены зависимости
    - toast-plate@5.1.19

## 6.1.21

### Patch Changes

- Обновлены зависимости
    - toast-plate@5.1.18

## 6.1.20

### Patch Changes

- Обновлены зависимости
    - toast-plate@5.1.17

## 6.1.19

### Patch Changes

### [#615](https://github.com/core-ds/core-components/pull/615)

- Обновлена зависимость react-swipeable до 7.0.0

## 6.1.18

### Patch Changes

### [#588](https://github.com/core-ds/core-components/pull/588)

- Добавлен \_\_esModule в cjs экспорт

- Обновлены зависимости
    - portal@3.1.4
    - stack@4.0.4
    - toast-plate@5.1.16

## 6.1.17

### Patch Changes

- Обновлены зависимости
    - toast-plate@5.1.15

## 6.1.16

### Patch Changes

- Обновлены зависимости
    - toast-plate@5.1.14

## 6.1.15

### Patch Changes

### [#526](https://github.com/core-ds/core-components/pull/526)

- В зависимости добавлена библиотека tslib

- Обновлены зависимости
    - portal@3.1.3
    - stack@4.0.3
    - toast-plate@5.1.13

## 6.1.14

### Patch Changes

- Обновлены зависимости
    - toast-plate@5.1.12

## 6.1.13

### Patch Changes

- Обновлены зависимости
    - toast-plate@5.1.11

## 6.1.12

### Patch Changes

- Обновлены зависимости
    - toast-plate@5.1.10

## 6.1.11

### Patch Changes

- Обновлены зависимости
    - toast-plate@5.1.9

## 6.1.10

### Patch Changes

- Обновлены зависимости
    - toast-plate@5.1.8

## 6.1.9

### Patch Changes

### [#418](https://github.com/core-ds/core-components/pull/418)

- Исправлена проблема с default-импортом в cjs форматах

- Обновлены зависимости
    - portal@3.1.2
    - stack@4.0.2
    - toast-plate@5.1.7

## 6.1.8

### Patch Changes

- Обновлены зависимости
    - portal@3.1.1

## 6.1.7

### Patch Changes

- Обновлены зависимости
    - toast-plate@5.1.6

## 6.1.6

### Patch Changes

- Обновлены зависимости
    - toast-plate@5.1.5

## 6.1.5

### Patch Changes

- Обновлены зависимости
    - toast-plate@5.1.4

## 6.1.4

### Patch Changes

- Обновлены зависимости
    - portal@3.1.0

## 6.1.3

### Patch Changes

- @alfalab/core-components-toast-plate@5.1.3

## 6.1.2

### Patch Changes

- Updated dependencies [[#208](https://github.com/core-ds/core-components/pull/208)]
    - @alfalab/core-components-toast-plate@5.1.2

## 6.1.1

### Patch Changes

- Updated dependencies [[#189](https://github.com/core-ds/core-components/pull/189)]
- Updated dependencies [[#261](https://github.com/core-ds/core-components/pull/261)]
    - @alfalab/core-components-toast-plate@5.1.1

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [6.1.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@6.0.3...@alfalab/core-components-notification@6.1.0) (2022-09-12)

### Features

- **toast-plate:** added inverted views ([#243](https://github.com/core-ds/core-components/issues/243)) ([a527d15](https://github.com/core-ds/core-components/commit/a527d152ab0705b429180ffe009886ff8920686a))

## [6.0.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@6.0.2...@alfalab/core-components-notification@6.0.3) (2022-09-02)

**Note:** Version bump only for package @alfalab/core-components-notification

## [6.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@6.0.1...@alfalab/core-components-notification@6.0.2) (2022-08-31)

**Note:** Version bump only for package @alfalab/core-components-notification

## [6.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@6.0.0...@alfalab/core-components-notification@6.0.1) (2022-08-19)

**Note:** Version bump only for package @alfalab/core-components-notification

# [6.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.4.2...@alfalab/core-components-notification@6.0.0) (2022-08-17)

### Features

- removed dist directory in published packages ([#200](https://github.com/core-ds/core-components/issues/200)) ([8af8fee](https://github.com/core-ds/core-components/commit/8af8fee53ca0bd19fa2d1ca1422e0df23096e2c8))

### BREAKING CHANGES

- Изменена директория расположения индексных файлов в опубликованных пакетах (удалена
  директория dist)

## [5.4.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.4.1...@alfalab/core-components-notification@5.4.2) (2022-08-17)

### Bug Fixes

- returned dist directory ([#199](https://github.com/core-ds/core-components/issues/199)) ([fabc15e](https://github.com/core-ds/core-components/commit/fabc15effa1457ca65ec7238206f1b1fc2a2a613))

## [5.4.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.4.0...@alfalab/core-components-notification@5.4.1) (2022-08-11)

**Note:** Version bump only for package @alfalab/core-components-notification

# [5.4.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.3.3...@alfalab/core-components-notification@5.4.0) (2022-08-04)

### Features

- react 18 support ([#159](https://github.com/core-ds/core-components/issues/159)) ([2e6693c](https://github.com/core-ds/core-components/commit/2e6693c62f534e333aadb7d3fff4ffd78ac84c63))

## [5.3.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.3.2...@alfalab/core-components-notification@5.3.3) (2022-07-18)

**Note:** Version bump only for package @alfalab/core-components-notification

## [5.3.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.3.1...@alfalab/core-components-notification@5.3.2) (2022-07-15)

### Bug Fixes

- bump packages version ([#153](https://github.com/core-ds/core-components/issues/153)) ([fd3e082](https://github.com/core-ds/core-components/commit/fd3e08205672129cdce04e1000c673f2cd9c10da))

## [5.3.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.3.0...@alfalab/core-components-notification@5.3.1) (2022-07-14)

**Note:** Version bump only for package @alfalab/core-components-notification

# [5.3.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.2.10...@alfalab/core-components-notification@5.3.0) (2022-06-28)

### Features

- circumflexus retrieval ([#57](https://github.com/core-ds/core-components/issues/57)) ([3820da8](https://github.com/core-ds/core-components/commit/3820da818bcdcbee6904c648b3e29c3c828fe202))

## [5.2.10](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.2.9...@alfalab/core-components-notification@5.2.10) (2022-06-24)

### Bug Fixes

- **icon-button:** fix disabled colors ([#104](https://github.com/core-ds/core-components/issues/104)) ([3f03849](https://github.com/core-ds/core-components/commit/3f038495bb63f72cd81ceeedbe55b52119581d57))

## [5.2.9](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.2.8...@alfalab/core-components-notification@5.2.9) (2022-06-23)

**Note:** Version bump only for package @alfalab/core-components-notification

## [5.2.8](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.2.7...@alfalab/core-components-notification@5.2.8) (2022-06-20)

### Bug Fixes

- **badge:** fix classname ([#100](https://github.com/core-ds/core-components/issues/100)) ([4b5f2bc](https://github.com/core-ds/core-components/commit/4b5f2bc9ab17daf865a5515828d178eaff94bd2d))
- **icon-button:** fix loading ([#105](https://github.com/core-ds/core-components/issues/105)) ([0b133f0](https://github.com/core-ds/core-components/commit/0b133f042e86702ec2861915f2cdbcdbad9ca905))

## [5.2.7](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.2.6...@alfalab/core-components-notification@5.2.7) (2022-06-03)

**Note:** Version bump only for package @alfalab/core-components-notification

# [5.2.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.1.1...@alfalab/core-components-notification@5.2.0) (2022-03-04)

### Features

- Исправить импорты в сторях. ([#998](https://github.com/core-ds/core-components/issues/998)) ([e6a654a](https://github.com/core-ds/core-components/commit/e6a654a0599451c7d149484cb61d8067eed083b7))

## [5.1.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.1.0...@alfalab/core-components-notification@5.1.1) (2022-02-17)

**Note:** Version bump only for package @alfalab/core-components-notification

# [5.1.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.0.16...@alfalab/core-components-notification@5.1.0) (2022-02-15)

### Features

- **notification:** disabled trackMouse ([#987](https://github.com/core-ds/core-components/issues/987)) ([c237b04](https://github.com/core-ds/core-components/commit/c237b04be227d370b321bb2d4585ce72b4d9994e))

## [5.0.16](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.0.15...@alfalab/core-components-notification@5.0.16) (2022-02-09)

**Note:** Version bump only for package @alfalab/core-components-notification

## [5.0.15](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.0.14...@alfalab/core-components-notification@5.0.15) (2022-02-03)

**Note:** Version bump only for package @alfalab/core-components-notification

## [5.0.14](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.0.13...@alfalab/core-components-notification@5.0.14) (2022-02-02)

**Note:** Version bump only for package @alfalab/core-components-notification

## [5.0.13](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.0.12...@alfalab/core-components-notification@5.0.13) (2021-12-29)

**Note:** Version bump only for package @alfalab/core-components-notification

## [5.0.12](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.0.11...@alfalab/core-components-notification@5.0.12) (2021-12-14)

**Note:** Version bump only for package @alfalab/core-components-notification

## [5.0.11](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.0.10...@alfalab/core-components-notification@5.0.11) (2021-12-08)

**Note:** Version bump only for package @alfalab/core-components-notification

## [5.0.10](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.0.9...@alfalab/core-components-notification@5.0.10) (2021-12-01)

**Note:** Version bump only for package @alfalab/core-components-notification

## [5.0.9](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.0.8...@alfalab/core-components-notification@5.0.9) (2021-11-26)

**Note:** Version bump only for package @alfalab/core-components-notification

## [5.0.8](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.0.7...@alfalab/core-components-notification@5.0.8) (2021-11-16)

**Note:** Version bump only for package @alfalab/core-components-notification

## [5.0.7](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.0.6...@alfalab/core-components-notification@5.0.7) (2021-10-25)

### Bug Fixes

- **textarea:** поправлен отступ в размере xl ([#859](https://github.com/core-ds/core-components/issues/859)) ([fcd586b](https://github.com/core-ds/core-components/commit/fcd586b03761bda053c7c3fd9381bb94227711d7))

## [5.0.6](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.0.5...@alfalab/core-components-notification@5.0.6) (2021-09-14)

**Note:** Version bump only for package @alfalab/core-components-notification

## [5.0.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.0.4...@alfalab/core-components-notification@5.0.5) (2021-08-27)

**Note:** Version bump only for package @alfalab/core-components-notification

## [5.0.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.0.3...@alfalab/core-components-notification@5.0.4) (2021-08-04)

**Note:** Version bump only for package @alfalab/core-components-notification

## [5.0.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.0.2...@alfalab/core-components-notification@5.0.3) (2021-07-23)

**Note:** Version bump only for package @alfalab/core-components-notification

## [5.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.0.1...@alfalab/core-components-notification@5.0.2) (2021-07-19)

**Note:** Version bump only for package @alfalab/core-components-notification

## [5.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@5.0.0...@alfalab/core-components-notification@5.0.1) (2021-07-09)

**Note:** Version bump only for package @alfalab/core-components-notification

# [5.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@4.1.0...@alfalab/core-components-notification@5.0.0) (2021-07-08)

### Features

- upgrade storybook ([#696](https://github.com/core-ds/core-components/issues/696))

# [4.1.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@4.0.1...@alfalab/core-components-notification@4.1.0) (2021-06-22)

### Features

- **notification:** add null autoCloseDelay ([#698](https://github.com/core-ds/core-components/issues/698)) ([6c2f0e0](https://github.com/core-ds/core-components/commit/6c2f0e083ec94797e8193b19d8bbafd042a5c2a5))

## [4.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@4.0.0...@alfalab/core-components-notification@4.0.1) (2021-05-31)

**Note:** Version bump only for package @alfalab/core-components-notification

# [4.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@3.0.5...@alfalab/core-components-notification@4.0.0) (2021-05-25)

### Features

- **button:** add inverted ([#649](https://github.com/core-ds/core-components/issues/649)) ([be321b0](https://github.com/core-ds/core-components/commit/be321b07e99d20824138ad65141f3fbed1b6e315)), closes [#658](https://github.com/core-ds/core-components/issues/658) [#657](https://github.com/core-ds/core-components/issues/657)

### BREAKING CHANGES

- **button:** remove inverted themes

## [3.0.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@3.0.4...@alfalab/core-components-notification@3.0.5) (2021-05-25)

**Note:** Version bump only for package @alfalab/core-components-notification

## [3.0.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@3.0.3...@alfalab/core-components-notification@3.0.4) (2021-05-18)

**Note:** Version bump only for package @alfalab/core-components-notification

## [3.0.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@3.0.2...@alfalab/core-components-notification@3.0.3) (2021-05-07)

**Note:** Version bump only for package @alfalab/core-components-notification

## [3.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@3.0.1...@alfalab/core-components-notification@3.0.2) (2021-05-05)

**Note:** Version bump only for package @alfalab/core-components-notification

## [3.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@3.0.0...@alfalab/core-components-notification@3.0.1) (2021-05-04)

### Bug Fixes

- **notification:** move closest polyfill to mount ([#639](https://github.com/core-ds/core-components/issues/639)) ([364a9f6](https://github.com/core-ds/core-components/commit/364a9f69b632428394ce8571333d8f0e6dc11f1e))

# [3.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@2.2.0...@alfalab/core-components-notification@3.0.0) (2021-04-26)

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

# [2.2.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@2.1.3...@alfalab/core-components-notification@2.2.0) (2021-04-26)

### Bug Fixes

- **notification:** ie fixes ([#633](https://github.com/core-ds/core-components/issues/633)) ([decbf8f](https://github.com/core-ds/core-components/commit/decbf8f4d55cb48a5f3a6430e30e750104907552))

### Features

- **vars:** fresh colors ([10907ec](https://github.com/core-ds/core-components/commit/10907eca0f5556795529a90b41d2bc663ea01dfe))

## [2.1.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@2.1.2...@alfalab/core-components-notification@2.1.3) (2021-04-01)

**Note:** Version bump only for package @alfalab/core-components-notification

## [2.1.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@2.1.1...@alfalab/core-components-notification@2.1.2) (2021-03-30)

**Note:** Version bump only for package @alfalab/core-components-notification

## [2.1.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@2.1.0...@alfalab/core-components-notification@2.1.1) (2021-03-30)

**Note:** Version bump only for package @alfalab/core-components-notification

# [2.1.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@2.0.16...@alfalab/core-components-notification@2.1.0) (2021-03-24)

### Features

- **notification-manager:** add component ([#565](https://github.com/core-ds/core-components/issues/565)) ([ad6ffab](https://github.com/core-ds/core-components/commit/ad6ffabb0f9665cd453b862279e96b7a1a6f359b))

## [2.0.16](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@2.0.15...@alfalab/core-components-notification@2.0.16) (2021-03-19)

**Note:** Version bump only for package @alfalab/core-components-notification

## [2.0.15](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@2.0.13...@alfalab/core-components-notification@2.0.15) (2021-03-18)

### Bug Fixes

- one more sborka bug ([#579](https://github.com/core-ds/core-components/issues/579)) ([9fbe0be](https://github.com/core-ds/core-components/commit/9fbe0beca56ec5971de78b3f6cda25305b260efc))

## [2.0.13](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@2.0.11...@alfalab/core-components-notification@2.0.13) (2021-03-16)

### Bug Fixes

- border-radius in packages ([781749e](https://github.com/core-ds/core-components/commit/781749ef38aefd5a6707ac56d2e297dce9f3e073))

## [2.0.11](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@2.0.10...@alfalab/core-components-notification@2.0.11) (2021-03-15)

**Note:** Version bump only for package @alfalab/core-components-notification

## [2.0.10](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@2.0.9...@alfalab/core-components-notification@2.0.10) (2021-03-14)

### Bug Fixes

- **button:** set type button by default ([#564](https://github.com/core-ds/core-components/issues/564)) ([59fdefd](https://github.com/core-ds/core-components/commit/59fdefd4f37fbe589840aa8944d88bde5b8cda6e))

## [2.0.9](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@2.0.8...@alfalab/core-components-notification@2.0.9) (2021-03-10)

**Note:** Version bump only for package @alfalab/core-components-notification

## [2.0.8](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@2.0.7...@alfalab/core-components-notification@2.0.8) (2021-03-04)

**Note:** Version bump only for package @alfalab/core-components-notification

## [2.0.7](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@2.0.6...@alfalab/core-components-notification@2.0.7) (2021-03-03)

**Note:** Version bump only for package @alfalab/core-components-notification

## [2.0.6](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@2.0.5...@alfalab/core-components-notification@2.0.6) (2021-03-03)

**Note:** Version bump only for package @alfalab/core-components-notification

## [2.0.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@2.0.4...@alfalab/core-components-notification@2.0.5) (2021-03-03)

**Note:** Version bump only for package @alfalab/core-components-notification

## [2.0.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@2.0.3...@alfalab/core-components-notification@2.0.4) (2021-02-20)

**Note:** Version bump only for package @alfalab/core-components-notification

## [2.0.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@2.0.2...@alfalab/core-components-notification@2.0.3) (2021-02-19)

**Note:** Version bump only for package @alfalab/core-components-notification

## [2.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@2.0.1...@alfalab/core-components-notification@2.0.2) (2021-02-19)

### Bug Fixes

- **notification:** fix css var name ([#526](https://github.com/core-ds/core-components/issues/526)) ([6bbc851](https://github.com/core-ds/core-components/commit/6bbc851fba023309292a89f0152fbe0603a955a1))

## [2.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@2.0.0...@alfalab/core-components-notification@2.0.1) (2021-02-19)

**Note:** Version bump only for package @alfalab/core-components-notification

# [2.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-notification@1.4.0...@alfalab/core-components-notification@2.0.0) (2021-02-18)

### Bug Fixes

- update versions ([#525](https://github.com/core-ds/core-components/issues/525)) ([31b2e4c](https://github.com/core-ds/core-components/commit/31b2e4c92fde6e2b63a3391a4e053cd328e93e70))

* Betters toasts (#521) ([628b032](https://github.com/core-ds/core-components/commit/628b032f00dc36a71563f62238bd3f559968f320)), closes [#521](https://github.com/core-ds/core-components/issues/521)

### BREAKING CHANGES

- --notification-desktop-width var removed
