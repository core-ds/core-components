# @alfalab/core-components-calendar-with-skeleton

## 7.0.28

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-calendar@9.3.0

## 7.0.27

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-calendar@9.2.0

## 7.0.26

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-calendar@9.1.22

## 7.0.25

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-calendar@9.1.21

## 7.0.24

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-calendar@9.1.20

## 7.0.23

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-calendar@9.1.19

## 7.0.22

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-calendar@9.1.18

## 7.0.21

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-skeleton@7.0.6
- @alfalab/core-components-calendar@9.1.17

## 7.0.20

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-calendar@9.1.16

## 7.0.19

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-calendar@9.1.15

## 7.0.18

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-calendar@9.1.14

## 7.0.17

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-skeleton@7.0.5
- @alfalab/core-components-calendar@9.1.13

## 7.0.16

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-calendar@9.1.12

## 7.0.15

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-calendar@9.1.11

## 7.0.14

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-calendar@9.1.10

## 7.0.13

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-calendar@9.1.9

## 7.0.12

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-calendar@9.1.8
- @alfalab/core-components-skeleton@7.0.4

## 7.0.11

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-calendar@9.1.7

## 7.0.10

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-calendar@9.1.6

## 7.0.9

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-calendar@9.1.5

## 7.0.8

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-calendar@9.1.4

## 7.0.7

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-calendar@9.1.3

## 7.0.6

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-skeleton@7.0.3
    - @alfalab/core-components-calendar@9.1.2

## 7.0.5

### Patch Changes

<sup><time>06.03.2026</time></sup>

#### [#2102](https://github.com/core-ds/core-components/pull/2102)

##### Vars

- Удален файл `no-typography-index.css`

- Обновлены зависимости
    - @alfalab/core-components-calendar@9.1.1
    - @alfalab/core-components-skeleton@7.0.2

## 7.0.4

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-calendar@9.1.0

## 7.0.3

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-calendar@9.0.3

## 7.0.2

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-calendar@9.0.2

## 7.0.1

### Patch Changes

<sup><time>05.02.2026</time></sup>

#### [#2047](https://github.com/core-ds/core-components/pull/2047)

- Корректная версия `alfasans`-пакетов в `package.json`

- Обновлены зависимости
    - @alfalab/core-components-calendar@9.0.1
    - @alfalab/core-components-skeleton@7.0.1

## 7.0.0

### Major Changes

<sup><time>04.02.2026</time></sup>

#### [#1638](https://github.com/core-ds/core-components/pull/1638)

##### Button

- Удален `view=link` и `view=ghost`, которые были помечены как `deprecated` в `core-components@45.x.x`
- Удален `view=filled`, который был помечен как `deprecated` в `core-components@21.x.x`
- Удалены буквенные размеры компонента, которые были отмечены как `deprecated` в `core-components@44.x.x` (замените `xxs, xs, s, m, l, xl` на `32, 40, 48, 56, 64, 72` соответственно)

<sup><time>04.02.2026</time></sup>

#### [#1689](https://github.com/core-ds/core-components/pull/1689)

##### Modal

- Удалены буквенные размеры компонента, которые были отмечены как `deprecated` в `core-components@44.x.x` (замените `s, m, l, xl` на `500, 600, 800, 1140` соответственно)
- Удален пропс `fullscreen`, который был отмечен как `deprecated` в `core-components@25.x.x`. Вместо него передавайте `fullscreen` в пропс `size`

<sup><time>04.02.2026</time></sup>

#### [#1635](https://github.com/core-ds/core-components/pull/1635)

##### BaseModal

- Удалён matches полифил для поддержки работы focusLock в ie 11

<sup><time>04.02.2026</time></sup>

#### [#1989](https://github.com/core-ds/core-components/pull/1989)

##### Typography.{Text,Title,TitleMobile}

- Проп `font` помечен как `deprecated`
- Проп `font`, значения которого включает в себя `"alfasans"`, не имеет эффекта для шрифта `Alfa Interface Sans`, но для него сохраняется обратная совместимость по следующему принципу:
    - для компонента `Text`:
        1. для значения `font="alfasans"` соотвествует системный шрифт
    - для компонентов `Title` и `TitleMobile`:
        1. для значения `font="alfasans"` соотвествует шрифт `Styrene`
        2. для значения `font={ font: 'alfasans', systemCompat: boolean }` в зависимости от значения параметра `systemCompat`: `true` - системный шрифт, `false` - шрифт `Styrene`
- Для использования компонентов `Typography.{Text,Title,TitleMobile}` со шрифтом `Alfa Interface Sans` необходимо установить соответствующий пакет (пакеты)

<sup><time>04.02.2026</time></sup>

#### [#1853](https://github.com/core-ds/core-components/pull/1853)

##### Typography

- Исправление атомарного экспорта Text => TypographyText
- Исправление атомарного экспорта Title => TypographyTitle
- Исправление атомарного экспорта TitleResponsive => TypographyTitleResponsive
- Исправление атомарного экспорта TitleMobile => TypographyTitleMobile

<sup><time>04.02.2026</time></sup>

#### [#1851](https://github.com/core-ds/core-components/pull/1851)

##### PortalContext

- Удалён глобальный провайдер `PortalContext`, используйте вместо него актуальный пакет `@alfalab/core-components-config` ([инструкция](?path=/docs/portal--docs))

<sup><time>04.02.2026</time></sup>

#### [#1620](https://github.com/core-ds/core-components/pull/1620)

##### Shared

- Импорты browser и os утилит заменены с компаунд на атомарные

<sup><time>04.02.2026</time></sup>

#### [#1575](https://github.com/core-ds/core-components/pull/1575)

##### Typography

- Удален тип пропса `view` - `component`. Используйте `component-primary`

<sup><time>04.02.2026</time></sup>

#### [#1989](https://github.com/core-ds/core-components/pull/1989)

- Добавлен вариант пакета со шрифтом `Alfa Interface Sans`

<sup><time>04.02.2026</time></sup>

#### [#1841](https://github.com/core-ds/core-components/pull/1841)

- Обновлен `date-fns` до `4` версии

### Patch Changes

<sup><time>04.02.2026</time></sup>

#### [#1898](https://github.com/core-ds/core-components/pull/1898)

- Добавлена поддержка `React@19.0.0`

<sup><time>04.02.2026</time></sup>

#### [#1899](https://github.com/core-ds/core-components/pull/1899)

##### CalendarWithSkeleton

- Исправлена ошибка `findDOMNode`

- Обновлены зависимости
    - @alfalab/core-components-calendar@9.0.0
    - @alfalab/core-components-skeleton@7.0.0

## 6.0.10

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-calendar@8.0.10

## 6.0.9

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-calendar@8.0.9

## 6.0.8

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-calendar@8.0.8

## 6.0.7

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-calendar@8.0.7

## 6.0.6

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-calendar@8.0.6

## 6.0.5

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-calendar@8.0.5

## 6.0.4

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-calendar@8.0.4

## 6.0.3

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-calendar@8.0.3

## 6.0.2

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-skeleton@6.0.1
    - @alfalab/core-components-calendar@8.0.2

## 6.0.1

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-calendar@8.0.1

## 6.0.0

### Major Changes

<sup><time>05.08.2025</time></sup>

#### [#1611](https://github.com/core-ds/core-components/pull/1611)

Обновлена сборка.

Добавлены пропущенные зависимости.

Синхронизированы версии зависимостей.

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-calendar@8.0.0
    - @alfalab/core-components-skeleton@6.0.0

## 5.3.39

### Patch Changes

- Обновлены зависимости
    - calendar@7.20.0

## 5.3.38

### Patch Changes

- Обновлены зависимости
    - calendar@7.19.2

## 5.3.37

### Patch Changes

- Обновлены зависимости
    - calendar@7.19.1

## 5.3.36

### Patch Changes

- Обновлены зависимости
    - calendar@7.19.0

## 5.3.35

### Patch Changes

- Обновлены зависимости
    - calendar@7.18.7

## 5.3.34

### Patch Changes

- Обновлены зависимости
    - calendar@7.18.6

## 5.3.33

### Patch Changes

- Обновлены зависимости
    - calendar@7.18.5

## 5.3.32

### Patch Changes

- Обновлены зависимости
    - skeleton@5.4.0
    - calendar@7.18.4

## 5.3.31

### Patch Changes

- Обновлены зависимости
    - calendar@7.18.3

## 5.3.30

### Patch Changes

- Обновлены зависимости
    - calendar@7.18.2

## 5.3.29

### Patch Changes

- Обновлены зависимости
    - calendar@7.18.1

## 5.3.28

### Patch Changes

- Обновлены зависимости
    - calendar@7.18.0

## 5.3.27

### Patch Changes

- Обновлены зависимости
    - calendar@7.17.14

## 5.3.26

### Patch Changes

- Обновлены зависимости
    - calendar@7.17.13

## 5.3.25

### Patch Changes

- Обновлены зависимости
    - calendar@7.17.12

## 5.3.24

### Patch Changes

- Обновлены зависимости
    - calendar@7.17.11

## 5.3.23

### Patch Changes

- Обновлены зависимости
    - calendar@7.17.10

## 5.3.22

### Patch Changes

- Обновлены зависимости
    - calendar@7.17.9

## 5.3.21

### Patch Changes

- Обновлены зависимости
    - calendar@7.17.8

## 5.3.20

### Patch Changes

- Обновлены зависимости
    - skeleton@5.3.0
    - calendar@7.17.7

## 5.3.19

### Patch Changes

- Обновлены зависимости
    - calendar@7.17.6

## 5.3.18

### Patch Changes

- Обновлены зависимости
    - calendar@7.17.5

## 5.3.17

### Patch Changes

- Обновлены зависимости
    - calendar@7.17.4

## 5.3.16

### Patch Changes

<sup><time>09.01.2025</time></sup>

### [#1461](https://github.com/core-ds/core-components/pull/1461)

- Обновление зависимостей

- Обновлены зависимости
    - calendar@7.17.3
    - skeleton@5.2.3

## 5.3.15

### Patch Changes

- Обновлены зависимости
    - skeleton@5.2.2
    - calendar@7.17.2

## 5.3.14

### Patch Changes

<sup><time>13.12.2024</time></sup>

### [#1478](https://github.com/core-ds/core-components/pull/1478)

- Вендор classnames обновлён 2.3.1 -> 2.5.1

- Обновлены зависимости
    - calendar@7.17.1
    - skeleton@5.2.1

## 5.3.13

### Patch Changes

<sup><time>10.12.2024</time></sup>

### [#1480](https://github.com/core-ds/core-components/pull/1480)

- Добавлено sideEffects: false

- Обновлены зависимости
    - calendar@7.17.0

## 5.3.12

### Patch Changes

- Обновлены зависимости
    - calendar@7.16.0

## 5.3.11

### Patch Changes

- Обновлены зависимости
    - calendar@7.15.4

## 5.3.10

### Patch Changes

- Обновлены зависимости
    - calendar@7.15.3

## 5.3.9

### Patch Changes

- Обновлены зависимости
    - calendar@7.15.2

## 5.3.8

### Patch Changes

- Обновлены зависимости
    - calendar@7.15.1

## 5.3.7

### Patch Changes

- Обновлены зависимости
    - calendar@7.15.0

## 5.3.6

### Patch Changes

- Обновлены зависимости
    - calendar@7.14.2

## 5.3.5

### Patch Changes

- Обновлены зависимости
    - calendar@7.14.1

## 5.3.4

### Patch Changes

- Обновлены зависимости
    - calendar@7.14.0

## 5.3.3

### Patch Changes

- Обновлены зависимости
    - calendar@7.13.0

## 5.3.2

### Patch Changes

- Обновлены зависимости
    - calendar@7.12.1

## 5.3.1

### Patch Changes

<sup><time>13.09.2024</time></sup>

### [#1370](https://github.com/core-ds/core-components/pull/1370)

- Заменили числовые значения на переменные отступов

- Обновлены зависимости
    - skeleton@5.2.0
    - calendar@7.12.0

## 5.3.0

### Minor Changes

<sup><time>10.09.2024</time></sup>

### [#1347](https://github.com/core-ds/core-components/pull/1347)

- Добавлена сборка moderncssm (ES2020, esm, сырые css-модули, отключен импорт базовых токенов)

### Patch Changes

- Обновлены зависимости
    - calendar@7.11.0
    - skeleton@5.1.0

## 5.2.24

### Patch Changes

<sup><time>04.09.2024</time></sup>

### [#1353](https://github.com/core-ds/core-components/pull/1353)

- Обновлены наименования переменных отступов

- Обновлены зависимости
    - calendar@7.10.1

## 5.2.23

### Patch Changes

- Обновлены зависимости
    - calendar@7.10.0

## 5.2.22

### Patch Changes

- Обновлены зависимости
    - calendar@7.9.2

## 5.2.21

### Patch Changes

- Обновлены зависимости
    - calendar@7.9.1

## 5.2.20

### Patch Changes

- Обновлены зависимости
    - calendar@7.9.0

## 5.2.19

### Patch Changes

- Обновлены зависимости
    - calendar@7.8.0

## 5.2.18

### Patch Changes

- Обновлены зависимости
    - calendar@7.7.2

## 5.2.17

### Patch Changes

- Обновлены зависимости
    - calendar@7.7.1

## 5.2.16

### Patch Changes

- Обновлены зависимости
    - calendar@7.7.0

## 5.2.15

### Patch Changes

<sup><time>14.06.2024</time></sup>

### [#1235](https://github.com/core-ds/core-components/pull/1235)

- Добавлен параметр displayName для корректного отображения компонентов в React Devtools

- Обновлены зависимости
    - calendar@7.6.5

## 5.2.14

### Patch Changes

- Обновлены зависимости
    - calendar@7.6.4

## 5.2.13

### Patch Changes

- Обновлены зависимости
    - skeleton@5.0.0
    - calendar@7.6.3

## 5.2.12

### Patch Changes

- Обновлены зависимости
    - calendar@7.6.2

## 5.2.11

### Patch Changes

- Обновлены зависимости
    - calendar@7.6.1

## 5.2.10

### Patch Changes

- Обновлены зависимости
    - calendar@7.6.0

## 5.2.9

### Patch Changes

- Обновлены зависимости
    - calendar@7.5.2

## 5.2.8

### Patch Changes

- Обновлены зависимости
    - calendar@7.5.1

## 5.2.7

### Patch Changes

- Обновлены зависимости
    - calendar@7.5.0

## 5.2.6

### Patch Changes

- Обновлены зависимости
    - calendar@7.4.0

## 5.2.5

### Patch Changes

- Обновлены зависимости
    - calendar@7.3.4

## 5.2.4

### Patch Changes

- Обновлены зависимости
    - calendar@7.3.3

## 5.2.3

### Patch Changes

- Обновлены зависимости
    - calendar@7.3.2

## 5.2.2

### Patch Changes

- Обновлены зависимости
    - calendar@7.3.1

## 5.2.1

### Patch Changes

- Обновлены зависимости
    - calendar@7.3.0

## 5.2.0

### Minor Changes

### [#982](https://github.com/core-ds/core-components/pull/982)

- В компонентах CalendarInput, CalendarRange, CalendarWithSkeleton, Calendar, Confirmation, DateRangeInput, DateTimeInput, PassCode и Plate цветовые токены изменены на новые (синхронизация и обновление цветовых токенов в рамках перевода их значений на базовую палитру)

### Patch Changes

- Обновлены зависимости
    - calendar@7.2.0
    - skeleton@4.2.0

## 5.1.13

### Patch Changes

- Обновлены зависимости
    - calendar@7.1.3

## 5.1.12

### Patch Changes

- Обновлены зависимости
    - calendar@7.1.2

## 5.1.11

### Patch Changes

- Обновлены зависимости
    - calendar@7.1.1

## 5.1.10

### Patch Changes

- Обновлены зависимости
    - calendar@7.1.0

## 5.1.9

### Patch Changes

- Обновлены зависимости
    - calendar@7.0.9

## 5.1.8

### Patch Changes

- Обновлены зависимости
    - calendar@7.0.8

## 5.1.7

### Patch Changes

- Обновлены зависимости
    - calendar@7.0.7

## 5.1.6

### Patch Changes

- Обновлены зависимости
    - calendar@7.0.6

## 5.1.5

### Patch Changes

- Обновлены зависимости
    - calendar@7.0.5

## 5.1.4

### Patch Changes

- Обновлены зависимости
    - calendar@7.0.4

## 5.1.3

### Patch Changes

- Обновлены зависимости
    - calendar@7.0.3

## 5.1.2

### Patch Changes

- Обновлены зависимости
    - calendar@7.0.2

## 5.1.1

### Patch Changes

- Обновлены зависимости
    - calendar@7.0.1

## 5.1.0

### Minor Changes

### [#713](https://github.com/core-ds/core-components/pull/713)

- Теперь каждый пакет публикуется с исходниками

### Patch Changes

- Обновлены зависимости
    - calendar@7.0.0
    - skeleton@4.1.0

## 5.0.51

### Patch Changes

- Обновлены зависимости
    - calendar@6.6.2

## 5.0.50

### Patch Changes

### [#766](https://github.com/core-ds/core-components/pull/766)

- Удален скрипт отправки статистики (send-stats)

- Обновлены зависимости
    - calendar@6.6.1
    - skeleton@4.0.6

## 5.0.49

### Patch Changes

- Обновлены зависимости
    - calendar@6.6.0

## 5.0.48

### Patch Changes

- Обновлены зависимости
    - calendar@6.5.2

## 5.0.47

### Patch Changes

- Обновлены зависимости
    - calendar@6.5.1

## 5.0.46

### Patch Changes

### [#735](https://github.com/core-ds/core-components/pull/735)

- Изменены боковые отступы для компонента CalendarWithSkeleton

## 5.0.45

### Patch Changes

### [#664](https://github.com/core-ds/core-components/pull/664)

- Для скролла в десктопном календаре используется CSS реализация
- В мобильном календаре скролл вынесен на обертку ModalMobile

- Обновлены зависимости
    - calendar@6.5.0

## 5.0.44

### Patch Changes

- Обновлены зависимости
    - calendar@6.4.0

## 5.0.43

### Patch Changes

- Обновлены зависимости
    - calendar@6.3.3

## 5.0.42

### Patch Changes

- Обновлены зависимости
    - calendar@6.3.2

## 5.0.41

### Patch Changes

- Обновлены зависимости
    - calendar@6.3.1

## 5.0.40

### Patch Changes

- Обновлены зависимости
    - calendar@6.3.0

## 5.0.39

### Patch Changes

- Обновлены зависимости
    - calendar@6.2.18

## 5.0.38

### Patch Changes

- Обновлены зависимости
    - calendar@6.2.17

## 5.0.37

### Patch Changes

- Обновлены зависимости
    - calendar@6.2.16

## 5.0.36

### Patch Changes

### [#588](https://github.com/core-ds/core-components/pull/588)

- Добавлен \_\_esModule в cjs экспорт

- Обновлены зависимости
    - calendar@6.2.15
    - skeleton@4.0.5

## 5.0.35

### Patch Changes

- Обновлены зависимости
    - calendar@6.2.14

## 5.0.34

### Patch Changes

### [#557](https://github.com/core-ds/core-components/pull/557)

- Добавлены бордеры у выпадающих меню

## 5.0.33

### Patch Changes

- Обновлены зависимости
    - calendar@6.2.13

## 5.0.32

### Patch Changes

- Обновлены зависимости
    - calendar@6.2.12

## 5.0.31

### Patch Changes

- Обновлены зависимости
    - calendar@6.2.11

## 5.0.30

### Patch Changes

- Обновлены зависимости
    - calendar@6.2.10

## 5.0.29

### Patch Changes

### [#526](https://github.com/core-ds/core-components/pull/526)

- В зависимости добавлена библиотека tslib

- Обновлены зависимости
    - calendar@6.2.9
    - skeleton@4.0.4

## 5.0.28

### Patch Changes

- Обновлены зависимости
    - calendar@6.2.8

## 5.0.27

### Patch Changes

- Обновлены зависимости
    - calendar@6.2.7

## 5.0.26

### Patch Changes

### [#470](https://github.com/core-ds/core-components/pull/470)

- Обновлена версия react-transition-group

- Обновлены зависимости
    - calendar@6.2.6

## 5.0.25

### Patch Changes

- Обновлены зависимости
    - calendar@6.2.5

## 5.0.24

### Patch Changes

- Обновлены зависимости
    - calendar@6.2.4

## 5.0.23

### Patch Changes

- Обновлены зависимости
    - calendar@6.2.3

## 5.0.22

### Patch Changes

- Обновлены зависимости
    - calendar@6.2.2

## 5.0.21

### Patch Changes

- Обновлены зависимости
    - calendar@6.2.1

## 5.0.20

### Patch Changes

### [#418](https://github.com/core-ds/core-components/pull/418)

- Исправлена проблема с default-импортом в cjs форматах

- Обновлены зависимости
    - calendar@6.2.0
    - skeleton@4.0.3

## 5.0.19

### Patch Changes

- Обновлены зависимости
    - calendar@6.1.15

## 5.0.18

### Patch Changes

- Обновлены зависимости
    - calendar@6.1.14

## 5.0.17

### Patch Changes

- Обновлены зависимости
    - calendar@6.1.13

## 5.0.16

### Patch Changes

- Обновлены зависимости
    - calendar@6.1.12

## 5.0.15

### Patch Changes

- Обновлены зависимости
    - calendar@6.1.11

## 5.0.14

### Patch Changes

- Обновлены зависимости
    - calendar@6.1.10

## 5.0.13

### Patch Changes

- Обновлены зависимости
    - calendar@6.1.9

## 5.0.12

### Patch Changes

- Обновлены зависимости
    - calendar@6.1.8

## 5.0.11

### Patch Changes

- Обновлены зависимости
    - calendar@6.1.7

## 5.0.10

### Patch Changes

- Updated dependencies [[#282](https://github.com/core-ds/core-components/pull/282)]
    - @alfalab/core-components-calendar@6.1.6

## 5.0.9

### Patch Changes

- Updated dependencies [[#208](https://github.com/core-ds/core-components/pull/208)]
    - @alfalab/core-components-calendar@6.1.5

## 5.0.8

### Patch Changes

- Updated dependencies [[#175](https://github.com/core-ds/core-components/pull/175)]
    - @alfalab/core-components-calendar@6.1.4

## 5.0.7

### Patch Changes

- Updated dependencies [[#189](https://github.com/core-ds/core-components/pull/189)]
    - @alfalab/core-components-calendar@6.1.3

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [5.0.6](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@5.0.5...@alfalab/core-components-calendar-with-skeleton@5.0.6) (2022-09-13)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [5.0.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@5.0.4...@alfalab/core-components-calendar-with-skeleton@5.0.5) (2022-09-12)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [5.0.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@5.0.3...@alfalab/core-components-calendar-with-skeleton@5.0.4) (2022-09-05)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [5.0.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@5.0.2...@alfalab/core-components-calendar-with-skeleton@5.0.3) (2022-09-02)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [5.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@5.0.1...@alfalab/core-components-calendar-with-skeleton@5.0.2) (2022-08-31)

### Bug Fixes

- fixed missing css vars ([#227](https://github.com/core-ds/core-components/issues/227)) ([42912d3](https://github.com/core-ds/core-components/commit/42912d306657490e8c7f577cb53120767d503fcb))

## [5.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@5.0.0...@alfalab/core-components-calendar-with-skeleton@5.0.1) (2022-08-19)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

# [5.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@4.5.3...@alfalab/core-components-calendar-with-skeleton@5.0.0) (2022-08-17)

### Features

- removed dist directory in published packages ([#200](https://github.com/core-ds/core-components/issues/200)) ([8af8fee](https://github.com/core-ds/core-components/commit/8af8fee53ca0bd19fa2d1ca1422e0df23096e2c8))

### BREAKING CHANGES

- Изменена директория расположения индексных файлов в опубликованных пакетах (удалена
  директория dist)

## [4.5.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@4.5.2...@alfalab/core-components-calendar-with-skeleton@4.5.3) (2022-08-17)

### Bug Fixes

- returned dist directory ([#199](https://github.com/core-ds/core-components/issues/199)) ([fabc15e](https://github.com/core-ds/core-components/commit/fabc15effa1457ca65ec7238206f1b1fc2a2a613))

## [4.5.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@4.5.1...@alfalab/core-components-calendar-with-skeleton@4.5.2) (2022-08-11)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [4.5.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@4.5.0...@alfalab/core-components-calendar-with-skeleton@4.5.1) (2022-08-09)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

# [4.5.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@4.4.9...@alfalab/core-components-calendar-with-skeleton@4.5.0) (2022-08-04)

### Features

- react 18 support ([#159](https://github.com/core-ds/core-components/issues/159)) ([2e6693c](https://github.com/core-ds/core-components/commit/2e6693c62f534e333aadb7d3fff4ffd78ac84c63))

## [4.4.9](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@4.4.8...@alfalab/core-components-calendar-with-skeleton@4.4.9) (2022-07-25)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [4.4.8](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@4.4.7...@alfalab/core-components-calendar-with-skeleton@4.4.8) (2022-07-18)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [4.4.7](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@4.4.6...@alfalab/core-components-calendar-with-skeleton@4.4.7) (2022-07-18)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [4.4.6](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@4.4.5...@alfalab/core-components-calendar-with-skeleton@4.4.6) (2022-07-15)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [4.4.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@4.4.4...@alfalab/core-components-calendar-with-skeleton@4.4.5) (2022-07-15)

### Bug Fixes

- bump packages version ([#153](https://github.com/core-ds/core-components/issues/153)) ([fd3e082](https://github.com/core-ds/core-components/commit/fd3e08205672129cdce04e1000c673f2cd9c10da))

## [4.4.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@4.4.3...@alfalab/core-components-calendar-with-skeleton@4.4.4) (2022-07-14)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [4.4.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@4.4.2...@alfalab/core-components-calendar-with-skeleton@4.4.3) (2022-07-11)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [4.4.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@4.4.1...@alfalab/core-components-calendar-with-skeleton@4.4.2) (2022-07-01)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [4.4.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@4.4.0...@alfalab/core-components-calendar-with-skeleton@4.4.1) (2022-06-30)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

# [4.4.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@4.3.0...@alfalab/core-components-calendar-with-skeleton@4.4.0) (2022-06-29)

### Features

- **calendar:** implement calendar mobile ([#54](https://github.com/core-ds/core-components/issues/54)) ([730f51d](https://github.com/core-ds/core-components/commit/730f51d35823273f122fe84a0369f95745fd2878))

# [4.3.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@4.2.5...@alfalab/core-components-calendar-with-skeleton@4.3.0) (2022-06-28)

### Features

- circumflexus retrieval ([#57](https://github.com/core-ds/core-components/issues/57)) ([3820da8](https://github.com/core-ds/core-components/commit/3820da818bcdcbee6904c648b3e29c3c828fe202))

## [4.2.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@4.2.4...@alfalab/core-components-calendar-with-skeleton@4.2.5) (2022-06-24)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [4.2.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@4.2.3...@alfalab/core-components-calendar-with-skeleton@4.2.4) (2022-06-23)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [4.2.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@4.2.2...@alfalab/core-components-calendar-with-skeleton@4.2.3) (2022-06-20)

### Bug Fixes

- **calendar:** increased specificity of the button css class ([#103](https://github.com/core-ds/core-components/issues/103)) ([3d20c11](https://github.com/core-ds/core-components/commit/3d20c112a1c161951afa2e1c6fca8d3c048501e7))

## [4.2.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@4.2.1...@alfalab/core-components-calendar-with-skeleton@4.2.2) (2022-06-03)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [4.1.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@4.1.1...@alfalab/core-components-calendar-with-skeleton@4.1.2) (2022-03-18)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [4.1.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@4.1.0...@alfalab/core-components-calendar-with-skeleton@4.1.1) (2022-03-04)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

# [4.1.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@4.0.0...@alfalab/core-components-calendar-with-skeleton@4.1.0) (2022-03-04)

### Features

- Исправить импорты в сторях. ([#998](https://github.com/core-ds/core-components/issues/998)) ([e6a654a](https://github.com/core-ds/core-components/commit/e6a654a0599451c7d149484cb61d8067eed083b7))

# [4.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@3.2.0...@alfalab/core-components-calendar-with-skeleton@4.0.0) (2022-02-17)

- refactor/calendar-range (#984) ([714f615](https://github.com/core-ds/core-components/commit/714f61590586bafe1060e652943e95c133ed002a)), closes [#984](https://github.com/core-ds/core-components/issues/984)

### BREAKING CHANGES

- Большое обновление CalendarRange

- feat(date-input): add some improvements

- feat(date-input): some updates

- feat(date-input): validation

- feat(calendar): change period selection logic

- fix(calendar): range styles

- fix(calendar): fix styles, add rangeComplete flag

- refactor(calendar-range): temporary

- fix(calendar-range): fix hook

- fix(calendar-range): fix period

- fix(calendar-range): fix tests, fix max date

- fix: update exports

- feat(calendar): allow empty values for PeriodSlider, update today

- fix(calendar-range): hide error icon

- chore(calendar-range): demo

- feat(calendar): use IconButton

- feat(calendar-range): add onChange, update demo

- fix(calendar-range): update width

- test(calendar-range): update snapshot

- fix: import date-fns separately

- fix(calendar-range): fix rest props

Co-authored-by: dmitrsavk <dmitrsavk@yandex.ru>

# [3.2.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@3.1.5...@alfalab/core-components-calendar-with-skeleton@3.2.0) (2022-02-17)

### Features

- **calendar:** design & logic updates ([#991](https://github.com/core-ds/core-components/issues/991)) ([358142c](https://github.com/core-ds/core-components/commit/358142c6d259e1463954139cc648787cdf461f76)), closes [#993](https://github.com/core-ds/core-components/issues/993) [#990](https://github.com/core-ds/core-components/issues/990)

## [3.1.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@3.1.4...@alfalab/core-components-calendar-with-skeleton@3.1.5) (2022-02-15)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [3.1.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@3.1.3...@alfalab/core-components-calendar-with-skeleton@3.1.4) (2022-02-09)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [3.1.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@3.1.2...@alfalab/core-components-calendar-with-skeleton@3.1.3) (2022-02-03)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [3.1.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@3.1.1...@alfalab/core-components-calendar-with-skeleton@3.1.2) (2022-02-02)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [3.1.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@3.1.0...@alfalab/core-components-calendar-with-skeleton@3.1.1) (2022-01-27)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

# [3.1.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@3.0.14...@alfalab/core-components-calendar-with-skeleton@3.1.0) (2022-01-17)

### Features

- **calendar:** split header to header & period-slider ([#939](https://github.com/core-ds/core-components/issues/939)) ([107cee0](https://github.com/core-ds/core-components/commit/107cee0f2b5d609a02b61023b324dcc8c98c5220))

## [3.0.14](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@3.0.13...@alfalab/core-components-calendar-with-skeleton@3.0.14) (2021-12-29)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [3.0.13](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@3.0.12...@alfalab/core-components-calendar-with-skeleton@3.0.13) (2021-12-14)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [3.0.12](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@3.0.11...@alfalab/core-components-calendar-with-skeleton@3.0.12) (2021-12-08)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [3.0.11](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@3.0.10...@alfalab/core-components-calendar-with-skeleton@3.0.11) (2021-12-08)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [3.0.10](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@3.0.9...@alfalab/core-components-calendar-with-skeleton@3.0.10) (2021-12-08)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [3.0.9](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@3.0.8...@alfalab/core-components-calendar-with-skeleton@3.0.9) (2021-11-26)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [3.0.8](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@3.0.7...@alfalab/core-components-calendar-with-skeleton@3.0.8) (2021-11-16)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [3.0.7](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@3.0.6...@alfalab/core-components-calendar-with-skeleton@3.0.7) (2021-09-14)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [3.0.6](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@3.0.5...@alfalab/core-components-calendar-with-skeleton@3.0.6) (2021-08-27)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [3.0.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@3.0.4...@alfalab/core-components-calendar-with-skeleton@3.0.5) (2021-08-13)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [3.0.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@3.0.3...@alfalab/core-components-calendar-with-skeleton@3.0.4) (2021-08-04)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [3.0.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@3.0.2...@alfalab/core-components-calendar-with-skeleton@3.0.3) (2021-07-23)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [3.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@3.0.1...@alfalab/core-components-calendar-with-skeleton@3.0.2) (2021-07-19)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [3.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@3.0.0...@alfalab/core-components-calendar-with-skeleton@3.0.1) (2021-07-09)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

# [3.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@2.0.5...@alfalab/core-components-calendar-with-skeleton@3.0.0) (2021-07-08)

### Features

- upgrade storybook ([#696](https://github.com/core-ds/core-components/issues/696))

## [2.0.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@2.0.4...@alfalab/core-components-calendar-with-skeleton@2.0.5) (2021-06-28)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [2.0.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@2.0.3...@alfalab/core-components-calendar-with-skeleton@2.0.4) (2021-06-22)

### Bug Fixes

- **calendar-with-skeleton:** ref & six weeks height issues ([#705](https://github.com/core-ds/core-components/issues/705)) ([907ebe1](https://github.com/core-ds/core-components/commit/907ebe18641ee2e7e91fc4622527404c20867a54))

## [2.0.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@2.0.2...@alfalab/core-components-calendar-with-skeleton@2.0.3) (2021-06-09)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [2.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@2.0.1...@alfalab/core-components-calendar-with-skeleton@2.0.2) (2021-06-08)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [2.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@2.0.0...@alfalab/core-components-calendar-with-skeleton@2.0.1) (2021-05-31)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

# [2.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@1.1.4...@alfalab/core-components-calendar-with-skeleton@2.0.0) (2021-05-25)

### Features

- **button:** add inverted ([#649](https://github.com/core-ds/core-components/issues/649)) ([be321b0](https://github.com/core-ds/core-components/commit/be321b07e99d20824138ad65141f3fbed1b6e315)), closes [#658](https://github.com/core-ds/core-components/issues/658) [#657](https://github.com/core-ds/core-components/issues/657)

### BREAKING CHANGES

- **button:** remove inverted themes

## [1.1.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@1.1.3...@alfalab/core-components-calendar-with-skeleton@1.1.4) (2021-05-25)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [1.1.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@1.1.2...@alfalab/core-components-calendar-with-skeleton@1.1.3) (2021-05-18)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [1.1.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@1.1.1...@alfalab/core-components-calendar-with-skeleton@1.1.2) (2021-05-07)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

## [1.1.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-calendar-with-skeleton@1.1.0...@alfalab/core-components-calendar-with-skeleton@1.1.1) (2021-04-26)

**Note:** Version bump only for package @alfalab/core-components-calendar-with-skeleton

# 1.1.0 (2021-04-09)

### Features

- **calendar-with-skeleton:** add component ([e940c88](https://github.com/core-ds/core-components/commit/e940c88703a7434e0db4ce0efc27a234455b449c))
