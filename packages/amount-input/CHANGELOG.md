# @alfalab/core-components-amount-input

## 9.4.8

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-input@17.3.2
- @alfalab/core-components-number-input@4.0.22
- @alfalab/core-components-with-suffix@6.1.2

## 9.4.7

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-input@17.3.1
- @alfalab/core-components-number-input@4.0.21
- @alfalab/core-components-with-suffix@6.1.1

## 9.4.6

### Patch Changes

<sup><time>04.12.2026</time></sup>

#### [#2485](https://github.com/core-ds/core-components/pull/2485)

##### AmountInput

- Токены `AmountInput` вынесены в `src/vars.css`

## 9.4.5

### Patch Changes

<sup><time>28.11.2026</time></sup>

#### [#2478](https://github.com/core-ds/core-components/pull/2478)

##### AmountInput

- Исправлено исчезновение значения из поля ввода при переключении `desktop/mobile`

#### Обновлены зависимости

- @alfalab/core-components-input@17.3.0
- @alfalab/core-components-with-suffix@6.1.0
- @alfalab/core-components-number-input@4.0.20

## 9.4.4

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-input@17.2.5
- @alfalab/core-components-number-input@4.0.19
- @alfalab/core-components-with-suffix@6.0.19

## 9.4.3

### Patch Changes

<sup><time>16.11.2026</time></sup>

#### [#2454](https://github.com/core-ds/core-components/pull/2454)

##### AmountInput, CodeInput, Calendar, Popover, Input, SelectWithTags, UniversalModal, Tabs

- Внутренние улучшения, не влияющие на работу компонента

#### Обновлены зависимости

- @alfalab/core-components-input@17.2.4
- @alfalab/core-components-number-input@4.0.18
- @alfalab/core-components-with-suffix@6.0.18

## 9.4.2

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-number-input@4.0.17

## 9.4.1

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.4.0
- @alfalab/core-components-number-input@4.0.16
- @alfalab/core-components-input@17.2.3
- @alfalab/core-components-with-suffix@6.0.17

## 9.4.0

### Minor Changes

<sup><time>23.10.2026</time></sup>

#### [#2400](https://github.com/core-ds/core-components/pull/2400)

##### AmountInput

- Для пропа `view` добавлено значение `shortMinorPart`: работает как `default`, но не дополняет копейки нулями (`1,2` вместо `1,20`)
- Для пропа `currency` добавлена поддержка `null`

### Patch Changes

<sup><time>23.10.2026</time></sup>

#### [#2400](https://github.com/core-ds/core-components/pull/2400)

##### AmountInput

- Исправлено изменение значение в режиме `readOnly`

## 9.3.5

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.3.0
- @alfalab/core-components-input@17.2.2
- @alfalab/core-components-number-input@4.0.15
- @alfalab/core-components-with-suffix@6.0.16

## 9.3.4

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.4
- @alfalab/core-components-input@17.2.1
- @alfalab/core-components-number-input@4.0.14
- @alfalab/core-components-with-suffix@6.0.15

## 9.3.3

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-with-suffix@6.0.14

## 9.3.2

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-input@17.2.0
- @alfalab/core-components-number-input@4.0.13
- @alfalab/core-components-with-suffix@6.0.13

## 9.3.1

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.3
- @alfalab/core-components-input@17.1.10
- @alfalab/core-components-number-input@4.0.12
- @alfalab/core-components-with-suffix@6.0.12

## 9.3.0

### Minor Changes

<sup><time>17.07.2026</time></sup>

#### [#2276](https://github.com/core-ds/core-components/pull/2276)

##### AmountInput

- Добавлен проп `zeroValue` `(false /* @default */ | true)` для обновленной логики работы с нулем `0`:
    - при фокусе нуль заменяется пустым значением
    - при потере фокуса пустое значение заменяется нулем
- Внутренние улучшения работы компонента

## 9.2.8

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.2
- @alfalab/core-components-input@17.1.9
- @alfalab/core-components-number-input@4.0.11
- @alfalab/core-components-with-suffix@6.0.11

## 9.2.7

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-input@17.1.8
- @alfalab/core-components-number-input@4.0.10
- @alfalab/core-components-with-suffix@6.0.10

## 9.2.6

### Patch Changes

<sup><time>05.06.2026</time></sup>

#### [#2234](https://github.com/core-ds/core-components/pull/2234)

##### AmountInput

- Возвращена возможность добавить обработчик `onKeyDown`

<sup><time>05.06.2026</time></sup>

#### [#2242](https://github.com/core-ds/core-components/pull/2242)

##### InternationalPhoneInput, NavigationBarPrivate, InputAutocomplete, KeyboardFocusable, SegmentedControl, DateRangeInput, FileUploadItem, IntlPhoneInput, SelectWithTags, ConfirmationV1, DateTimeInput, CalendarRange, ActionButton, ProductCover, AmountInput, Confirmation, RadioGroup, FilterTag, IconView, PureCell, Calendar, Carousel, Checkbox, Skeleton, Textarea, Gallery, Popover, Spinner, Button, Portal, Select, Shared, Switch, Input, Plate, Radio, Steps, Toast, Link, Tabs, Tag, Mq

- Апдейт версий пакета @alfalab/hooks

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.1
- @alfalab/core-components-input@17.1.7
- @alfalab/core-components-with-suffix@6.0.9
- @alfalab/core-components-number-input@4.0.9

## 9.2.5

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.0
- @alfalab/core-components-input@17.1.6
- @alfalab/core-components-number-input@4.0.8
- @alfalab/core-components-with-suffix@6.0.8

## 9.2.4

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-input@17.1.5
- @alfalab/core-components-number-input@4.0.7
- @alfalab/core-components-with-suffix@6.0.7

## 9.2.3

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-input@17.1.4
- @alfalab/core-components-number-input@4.0.6
- @alfalab/core-components-with-suffix@6.0.6

## 9.2.2

### Patch Changes

<sup><time>30.04.2026</time></sup>

#### [#2192](https://github.com/core-ds/core-components/pull/2192)

##### AmountInput

- Для `view="withZeroMinorPart"` исправлено форматирование пустого значения

<sup><time>30.04.2026</time></sup>

#### [#2196](https://github.com/core-ds/core-components/pull/2196)

##### AmountInput

- Улучшена работа анимации при отклонении ввода

## 9.2.1

### Patch Changes

<sup><time>24.04.2026</time></sup>

#### [#2184](https://github.com/core-ds/core-components/pull/2184)

##### AmountInput

- Для `view="withZeroMinorPart"` исправлено форматирование пустого значения при `blur`

## 9.2.0

### Minor Changes

<sup><time>27.03.2026</time></sup>

#### [#2140](https://github.com/core-ds/core-components/pull/2140)

##### AmountInput

- Уточнен цвет фона при отклоненни ввода
- Добавленны `css` переменные для настройки цвета фона при отклоненни ввода:
    - `--amount-input-input-reject-background-color`
    - `--amount-input-inverted-input-reject-background-color`

## 9.1.3

### Patch Changes

<sup><time>06.03.2026</time></sup>

#### [#2104](https://github.com/core-ds/core-components/pull/2104)

##### AmountInput

- Исправлена некорректная анимация отмены ввода

<sup><time>06.03.2026</time></sup>

#### [#2102](https://github.com/core-ds/core-components/pull/2102)

##### Vars

- Удален файл `no-typography-index.css`

- Обновлены зависимости
    - @alfalab/core-components-number-input@4.0.5
    - @alfalab/core-components-with-suffix@6.0.5
    - @alfalab/core-components-shared@2.1.1
    - @alfalab/core-components-input@17.1.3

## 9.1.2

### Patch Changes

<sup><time>27.02.2026</time></sup>

#### [#2084](https://github.com/core-ds/core-components/pull/2084)

##### AmountInput

- Исправлена специфичность стилей

<sup><time>27.02.2026</time></sup>

#### [#2053](https://github.com/core-ds/core-components/pull/2053)

##### Input, AmountInput, InputAutocomplete, NumberInput, Select, FormControl, SelectWithTags

- Небольшие улучшения кодовой базы компонентов

- Обновлены зависимости
    - @alfalab/core-components-input@17.1.2
    - @alfalab/core-components-number-input@4.0.4
    - @alfalab/core-components-with-suffix@6.0.4

## 9.1.1

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-input@17.1.1
    - @alfalab/core-components-number-input@4.0.3
    - @alfalab/core-components-with-suffix@6.0.3

## 9.1.0

### Minor Changes

<sup><time>20.02.2026</time></sup>

#### [#2076](https://github.com/core-ds/core-components/pull/2076)

##### Input

- Добавлен проп `fontWeight` для управления жирностью шрифта
- Проп `bold` помечен как `deprecated`. Используйте проп `fontWeight`

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-input@17.1.0
    - @alfalab/core-components-shared@2.1.0
    - @alfalab/core-components-number-input@4.0.2
    - @alfalab/core-components-with-suffix@6.0.2

## 9.0.1

### Patch Changes

<sup><time>05.02.2026</time></sup>

#### [#2047](https://github.com/core-ds/core-components/pull/2047)

- Корректная версия `alfasans`-пакетов в `package.json`

- Обновлены зависимости
    - @alfalab/core-components-input@17.0.1
    - @alfalab/core-components-number-input@4.0.1
    - @alfalab/core-components-shared@2.0.1
    - @alfalab/core-components-with-suffix@6.0.1

## 9.0.0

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

#### [#1961](https://github.com/core-ds/core-components/pull/1961)

##### AmountInput

- Осуществлен переход на [maskito](https://github.com/taiga-family/maskito)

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

<sup><time>04.02.2026</time></sup>

#### [#1975](https://github.com/core-ds/core-components/pull/1975)

##### NumberInput

- Для `disabled` и `readOnly` состояний добавлено отображение иконки замка

<sup><time>04.02.2026</time></sup>

#### [#1975](https://github.com/core-ds/core-components/pull/1975)

##### AmountInput

- Для `disabled` и `readOnly` состояний добавлено отображение иконки замка

### Patch Changes

<sup><time>04.02.2026</time></sup>

#### [#1898](https://github.com/core-ds/core-components/pull/1898)

- Добавлена поддержка `React@19.0.0`

- Обновлены зависимости
    - @alfalab/core-components-number-input@4.0.0
    - @alfalab/core-components-input@17.0.0
    - @alfalab/core-components-with-suffix@6.0.0
    - @alfalab/core-components-shared@2.0.0

## 8.1.6

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-input@16.0.5
    - @alfalab/core-components-number-input@3.0.6
    - @alfalab/core-components-with-suffix@5.0.5

## 8.1.5

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-input@16.0.4
    - @alfalab/core-components-number-input@3.0.5
    - @alfalab/core-components-with-suffix@5.0.4

## 8.1.4

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-number-input@3.0.4

## 8.1.3

### Patch Changes

<sup><time>13.11.2025</time></sup>

#### [#1950](https://github.com/core-ds/core-components/pull/1950)

##### AmountInput

- Откат измнений #1907, #1896 и #1889

- Обновлены зависимости
    - @alfalab/core-components-shared@1.1.1
    - @alfalab/core-components-input@16.0.3
    - @alfalab/core-components-number-input@3.0.3
    - @alfalab/core-components-with-suffix@5.0.3

## 8.1.2

### Patch Changes

<sup><time>03.10.2025</time></sup>

#### [#1811](https://github.com/core-ds/core-components/pull/1811)

- Добавлена span обертка над значениями `amount-input`
- Исправлен баг с некорректным отображением при выделении текста на os Windows

<sup><time>03.10.2025</time></sup>

#### [#1905](https://github.com/core-ds/core-components/pull/1905)

- Корректный `inputMode` для `AmountInput`

## 8.1.1

### Patch Changes

<sup><time>29.09.2025</time></sup>

#### [#1896](https://github.com/core-ds/core-components/pull/1896)

- Исправлен ввод цифр в начало инпута при уже введенном значении. Например, '2 000' -> '12 000'

## 8.1.0

### Minor Changes

<sup><time>19.09.2025</time></sup>

#### [#1889](https://github.com/core-ds/core-components/pull/1889)

- Добавлен проп `defaultValue` для задания значения по-умолчанию

### Patch Changes

<sup><time>19.09.2025</time></sup>

#### [#1889](https://github.com/core-ds/core-components/pull/1889)

- Исправлено поведение при контроллируем использовании - при задание проп `value`

## 8.0.2

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-input@16.0.2
    - @alfalab/core-components-number-input@3.0.2
    - @alfalab/core-components-with-suffix@5.0.2

## 8.0.1

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-input@16.0.1
    - @alfalab/core-components-number-input@3.0.1
    - @alfalab/core-components-shared@1.1.0
    - @alfalab/core-components-with-suffix@5.0.1

## 8.0.0

### Major Changes

<sup><time>05.08.2025</time></sup>

#### [#1611](https://github.com/core-ds/core-components/pull/1611)

Обновлена сборка.

Добавлены пропущенные зависимости.

Синхронизированы версии зависимостей.

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-input@16.0.0
    - @alfalab/core-components-number-input@3.0.0
    - @alfalab/core-components-shared@1.0.0
    - @alfalab/core-components-with-suffix@5.0.0

## 7.15.4

### Patch Changes

<sup><time>18.07.2025</time></sup>

### [#1633](https://github.com/core-ds/core-components/pull/1633)

- Теперь удаляется символ перед пробелом при размещении курсора после пробела и нажатии клавиши `Backspace`

## 7.15.3

### Patch Changes

<sup><time>04.07.2025</time></sup>

### [#1761](https://github.com/core-ds/core-components/pull/1761)

- Версия пакета @alfalab/data обновлена до 1.9.2

## 7.15.2

### Patch Changes

- Обновлены зависимости
    - shared@0.18.0
    - input@15.6.2
    - number-input@2.7.2
    - with-suffix@4.2.20

## 7.15.1

### Patch Changes

- Обновлены зависимости
    - shared@0.17.1
    - input@15.6.1
    - number-input@2.7.1
    - with-suffix@4.2.19

## 7.15.0

### Minor Changes

<sup><time>23.05.2025</time></sup>

### [#1673](https://github.com/core-ds/core-components/pull/1673)

- Добавлена возможность включить в правом аддоне компонент `Stepper` с помощью пропса `stepper`
- Расширен тип пропса `onChange`

### Patch Changes

- Обновлены зависимости
    - number-input@2.7.0
    - input@15.6.0
    - with-suffix@4.2.18

## 7.14.2

### Patch Changes

- Обновлены зависимости
    - shared@0.17.0
    - input@15.5.5
    - with-suffix@4.2.17

## 7.14.1

### Patch Changes

- Обновлены зависимости
    - input@15.5.4
    - with-suffix@4.2.16

## 7.14.0

### Minor Changes

<sup><time>28.02.2025</time></sup>

### [#1588](https://github.com/core-ds/core-components/pull/1588)

- Обновлена версия @alfalab/utils до 1.18.0

### Patch Changes

- Обновлены зависимости
    - input@15.5.3
    - with-suffix@4.2.15

## 7.13.2

### Patch Changes

- Обновлены зависимости
    - shared@0.16.0
    - input@15.5.2
    - with-suffix@4.2.14

## 7.13.1

### Patch Changes

- Обновлены зависимости
    - shared@0.15.0
    - input@15.5.1
    - with-suffix@4.2.13

## 7.13.0

### Minor Changes

<sup><time>09.01.2025</time></sup>

### [#1461](https://github.com/core-ds/core-components/pull/1461)

- Добавлен 40 размер

### Patch Changes

- Обновлены зависимости
    - with-suffix@4.2.12
    - input@15.5.0

## 7.12.7

### Patch Changes

<sup><time>26.12.2024</time></sup>

### [#1502](https://github.com/core-ds/core-components/pull/1502)

- Апдейт версий пакетов (в них починена сборка esm-версии): @alfalab/data, @alfalab/hooks, @alfalab/utils

- Обновлены зависимости
    - input@15.4.0
    - shared@0.14.1
    - with-suffix@4.2.11

## 7.12.6

### Patch Changes

<sup><time>13.12.2024</time></sup>

### [#1478](https://github.com/core-ds/core-components/pull/1478)

- Вендор classnames обновлён 2.3.1 -> 2.5.1

- Обновлены зависимости
    - input@15.3.4
    - with-suffix@4.2.10

## 7.12.5

### Patch Changes

<sup><time>10.12.2024</time></sup>

### [#1480](https://github.com/core-ds/core-components/pull/1480)

- Добавлено sideEffects: false

- Обновлены зависимости
    - input@15.3.3
    - with-suffix@4.2.9

## 7.12.4

### Patch Changes

- Обновлены зависимости
    - input@15.3.2
    - with-suffix@4.2.8

## 7.12.3

### Patch Changes

<sup><time>18.11.2024</time></sup>

### [#1426](https://github.com/core-ds/core-components/pull/1426)

- Добавлен пакет @alfalab/core-config для глобальных настроек библиотеки. В него включены параметры: breakpoint для переключения между десктопной и мобильной версиями и client для выбора версии по умолчанию при серверном рендеринге

- Обновлены зависимости
    - shared@0.14.0
    - input@15.3.1
    - with-suffix@4.2.7

## 7.12.2

### Patch Changes

- Обновлены зависимости
    - input@15.3.0
    - with-suffix@4.2.6

## 7.12.1

### Patch Changes

- Обновлены зависимости
    - input@15.2.1
    - with-suffix@4.2.5

## 7.12.0

### Minor Changes

<sup><time>20.09.2024</time></sup>

### [#1213](https://github.com/core-ds/core-components/pull/1213)

- Добавлена возможность глобального переопределения breakpoint компонентов [Документация](https://core-ds.github.io/core-components/master/?path=/docs/instructions-breakpoints--docs)

### Patch Changes

- Обновлены зависимости
    - input@15.2.0
    - shared@0.13.0
    - with-suffix@4.2.4

## 7.11.3

### Patch Changes

- Обновлены зависимости
    - input@15.1.3
    - with-suffix@4.2.3

## 7.11.2

### Patch Changes

- Обновлены зависимости
    - input@15.1.2
    - with-suffix@4.2.2

## 7.11.1

### Patch Changes

<sup><time>13.09.2024</time></sup>

### [#1376](https://github.com/core-ds/core-components/pull/1376)

- Исправлена ошибка 'Pattern attribute value is not a valid regular expression: invalid character in character class'

- Обновлены зависимости
    - with-suffix@4.2.1
    - input@15.1.1

## 7.11.0

### Minor Changes

<sup><time>10.09.2024</time></sup>

### [#1347](https://github.com/core-ds/core-components/pull/1347)

- Добавлена сборка moderncssm (ES2020, esm, сырые css-модули, отключен импорт базовых токенов)

### Patch Changes

- Обновлены зависимости
    - input@15.1.0
    - with-suffix@4.2.0

## 7.10.0

### Minor Changes

<sup><time>04.09.2024</time></sup>

### [#1309](https://github.com/core-ds/core-components/pull/1309)

- Исправлена логика отображения placeholder. Теперь, если передано свойство label и labelView='inner', то placeholder не будет отображаться

<sup><time>04.09.2024</time></sup>

### [#1349](https://github.com/core-ds/core-components/pull/1349)

- При событии `blur` для `view=default` будет очищаться запятая, если она является последним символом
- Для состояний `disabled` и `readOnly` исправлены цвета. Дробная часть числа будет окрашена в соответствие с целой частью числа
- Исправлены `inverted` цвета

### Patch Changes

<sup><time>04.09.2024</time></sup>

### [#1318](https://github.com/core-ds/core-components/pull/1318)

- Исправлена ​​логика обработки value, длина которого превышает integerLength

- Обновлены зависимости
    - input@15.0.5
    - with-suffix@4.1.37

## 7.9.15

### Patch Changes

<sup><time>20.08.2024</time></sup>

### [#1334](https://github.com/core-ds/core-components/pull/1334)

- Корректно проставляется `inputClassName`

## 7.9.14

### Patch Changes

- Обновлены зависимости
    - input@15.0.4
    - with-suffix@4.1.36

## 7.9.13

### Patch Changes

- Обновлены зависимости
    - input@15.0.3
    - with-suffix@4.1.35

## 7.9.12

### Patch Changes

- Обновлены зависимости
    - input@15.0.2
    - with-suffix@4.1.34

## 7.9.11

### Patch Changes

- Обновлены зависимости
    - input@15.0.1
    - with-suffix@4.1.33

## 7.9.10

### Patch Changes

- Обновлены зависимости
    - input@15.0.0
    - with-suffix@4.1.32

## 7.9.9

### Patch Changes

- Обновлены зависимости
    - with-suffix@4.1.31
    - input@14.4.7

## 7.9.8

### Patch Changes

- Обновлены зависимости
    - input@14.4.6
    - with-suffix@4.1.30

## 7.9.7

### Patch Changes

<sup><time>14.06.2024</time></sup>

### [#1235](https://github.com/core-ds/core-components/pull/1235)

- Добавлен параметр displayName для корректного отображения компонентов в React Devtools

- Обновлены зависимости
    - input@14.4.5
    - with-suffix@4.1.29

## 7.9.6

### Patch Changes

- Обновлены зависимости
    - input@14.4.4
    - with-suffix@4.1.28

## 7.9.5

### Patch Changes

- Обновлены зависимости
    - input@14.4.3
    - with-suffix@4.1.27

## 7.9.4

### Patch Changes

- Обновлены зависимости
    - input@14.4.2
    - with-suffix@4.1.26

## 7.9.3

### Patch Changes

- Обновлены зависимости
    - input@14.4.1
    - with-suffix@4.1.25

## 7.9.2

### Patch Changes

<sup><time>27.04.2024</time></sup>

### [#1174](https://github.com/core-ds/core-components/pull/1174)

- Обновление библиотеки ui-primitives и зависящих от нее файлов.

- Обновлены зависимости
    - input@14.4.0
    - with-suffix@4.1.24

## 7.9.1

### Patch Changes

- Обновлены зависимости
    - input@14.3.3
    - with-suffix@4.1.23

## 7.9.0

### Minor Changes

<sup><time>29.03.2024</time></sup>

### [#1147](https://github.com/core-ds/core-components/pull/1147)

- Обновили версии пакетов @alfalab/utils и @alfalab/data

## 7.8.2

### Patch Changes

- Обновлены зависимости
    - input@14.3.2
    - with-suffix@4.1.22

## 7.8.1

### Patch Changes

- Обновлены зависимости
    - input@14.3.1
    - with-suffix@4.1.21

## 7.8.0

### Minor Changes

<sup><time>04.03.2024</time></sup>

### [#1116](https://github.com/core-ds/core-components/pull/1116)

- Добавлено новое свойство transparentMinor, теперь есть возможность отключить полупрозрачность минорной части

<sup><time>04.03.2024</time></sup>

### [#1108](https://github.com/core-ds/core-components/pull/1108)

- обновлены минорные версии @alfalab/utils и @alfalab/data

## 7.7.0

### Minor Changes

<sup><time>12.02.2024</time></sup>

### [#1021](https://github.com/core-ds/core-components/pull/1021)

- Добавлены новые способы указать размеры - 48, 56, 64, 72. Буквенные значения размеров s, m, l, xl теперь deprecated, используйте вместо них 48, 56, 64, 72 соответственно

### Patch Changes

- Обновлены зависимости
    - input@14.3.0
    - with-suffix@4.1.20

## 7.6.3

### Patch Changes

- Обновлены зависимости
    - input@14.2.0
    - with-suffix@4.1.19

## 7.6.2

### Patch Changes

- Обновлены зависимости
    - input@14.1.2
    - with-suffix@4.1.18

## 7.6.1

### Patch Changes

- Обновлены зависимости
    - input@14.1.1
    - with-suffix@4.1.17

## 7.6.0

### Minor Changes

### [#1017](https://github.com/core-ds/core-components/pull/1017)

- Добавлен проп codeFormat: 'letter' | 'symbolic'

### Patch Changes

- Обновлены зависимости
    - input@14.1.0
    - with-suffix@4.1.16

## 7.5.6

### Patch Changes

- Обновлены зависимости
    - input@14.0.1
    - with-suffix@4.1.15

## 7.5.5

### Patch Changes

- Обновлены зависимости
    - input@14.0.0
    - with-suffix@4.1.14

## 7.5.4

### Patch Changes

- Обновлены зависимости
    - input@13.0.2
    - with-suffix@4.1.13

## 7.5.3

### Patch Changes

- Обновлены зависимости
    - input@13.0.1
    - with-suffix@4.1.12

## 7.5.2

### Patch Changes

### [#955](https://github.com/core-ds/core-components/pull/955)

- Разрешена вставка значений, содержащих нецифровые символы (123₽ -> 123)

- Обновлены зависимости
    - input@13.0.0
    - with-suffix@4.1.11

## 7.5.1

### Patch Changes

- Обновлены зависимости
    - input@12.3.0
    - with-suffix@4.1.10

## 7.5.0

### Minor Changes

### [#892](https://github.com/core-ds/core-components/pull/892)

- Добавлен проп view: 'default' | 'withZeroMinorPart'

### Patch Changes

- Обновлены зависимости
    - input@12.2.1
    - with-suffix@4.1.9

## 7.4.8

### Patch Changes

- Обновлены зависимости
    - input@12.2.0
    - with-suffix@4.1.8

## 7.4.7

### Patch Changes

- Обновлены зависимости
    - input@12.1.4
    - with-suffix@4.1.7

## 7.4.6

### Patch Changes

- Обновлены зависимости
    - input@12.1.3
    - with-suffix@4.1.6

## 7.4.5

### Patch Changes

- Обновлены зависимости
    - input@12.1.2
    - with-suffix@4.1.5

## 7.4.4

### Patch Changes

- Обновлены зависимости
    - input@12.1.1
    - with-suffix@4.1.4

## 7.4.3

### Patch Changes

- Обновлены зависимости
    - input@12.1.0
    - with-suffix@4.1.3

## 7.4.2

### Patch Changes

- Обновлены зависимости
    - with-suffix@4.1.2
    - input@12.0.2

## 7.4.1

### Patch Changes

- Обновлены зависимости
    - input@12.0.1
    - with-suffix@4.1.1

## 7.4.0

### Minor Changes

### [#713](https://github.com/core-ds/core-components/pull/713)

- Теперь каждый пакет публикуется с исходниками

### Patch Changes

- Обновлены зависимости
    - input@12.0.0
    - with-suffix@4.1.0

## 7.3.2

### Patch Changes

### [#766](https://github.com/core-ds/core-components/pull/766)

- Удален скрипт отправки статистики (send-stats)

- Обновлены зависимости
    - input@11.1.18
    - with-suffix@4.0.33

## 7.3.1

### Patch Changes

- Обновлены зависимости
    - input@11.1.17
    - with-suffix@4.0.32

## 7.3.0

### Minor Changes

### [#712](https://github.com/core-ds/core-components/pull/712)

- обновлены минорные версии @alfalab/utils и @alfalab/data

## 7.2.17

### Patch Changes

- Обновлены зависимости
    - input@11.1.16
    - with-suffix@4.0.31

## 7.2.16

### Patch Changes

- Обновлены зависимости
    - input@11.1.15
    - with-suffix@4.0.30

## 7.2.15

### Patch Changes

- Обновлены зависимости
    - input@11.1.14
    - with-suffix@4.0.29

## 7.2.14

### Patch Changes

### [#649](https://github.com/core-ds/core-components/pull/649)

- Исправлен паттерн с positiveOnly={false}

- Обновлены зависимости
    - input@11.1.13
    - with-suffix@4.0.28

## 7.2.13

### Patch Changes

- Обновлены зависимости
    - input@11.1.12
    - with-suffix@4.0.27

## 7.2.12

### Patch Changes

- Обновлены зависимости
    - input@11.1.11
    - with-suffix@4.0.26

## 7.2.11

### Patch Changes

- Обновлены зависимости
    - input@11.1.10
    - with-suffix@4.0.25

## 7.2.10

### Patch Changes

### [#588](https://github.com/core-ds/core-components/pull/588)

- Добавлен \_\_esModule в cjs экспорт

- Обновлены зависимости
    - input@11.1.9
    - with-suffix@4.0.24

## 7.2.9

### Patch Changes

- Обновлены зависимости
    - input@11.1.8
    - with-suffix@4.0.23

## 7.2.8

### Patch Changes

### [#526](https://github.com/core-ds/core-components/pull/526)

- В зависимости добавлена библиотека tslib

- Обновлены зависимости
    - input@11.1.7
    - with-suffix@4.0.22

## 7.2.7

### Patch Changes

- Обновлены зависимости
    - input@11.1.6
    - with-suffix@4.0.21

## 7.2.6

### Patch Changes

- Обновлены зависимости
    - input@11.1.5
    - with-suffix@4.0.20

## 7.2.5

### Patch Changes

- Обновлены зависимости
    - input@11.1.4
    - with-suffix@4.0.19

## 7.2.4

### Patch Changes

- Обновлены зависимости
    - input@11.1.3
    - with-suffix@4.0.18

## 7.2.3

### Patch Changes

- Обновлены зависимости
    - input@11.1.2
    - with-suffix@4.0.17

## 7.2.2

### Patch Changes

### [#418](https://github.com/core-ds/core-components/pull/418)

- Исправлена проблема с default-импортом в cjs форматах

- Обновлены зависимости
    - input@11.1.1
    - with-suffix@4.0.16

## 7.2.1

### Patch Changes

- Обновлены зависимости
    - with-suffix@4.0.15

## 7.2.0

### Minor Changes

### [#342](https://github.com/core-ds/core-components/pull/342)

- В компонентах Gallery и Input иконки подгружаемые с cdn были заменены на иконки из icons-glyph

### Patch Changes

- Обновлены зависимости
    - input@11.1.0
    - with-suffix@4.0.14

## 7.1.1

### Patch Changes

- Обновлены зависимости
    - input@11.0.2
    - with-suffix@4.0.13

## 7.1.0

### Minor Changes

### [#308](https://github.com/core-ds/core-components/pull/308)

- Добавлен новый пропс в компонент Amount - codeFormat, который отображает код валюты в зависимости от указанного формата.
  Обновлена библиотека @alfalab/utils, теперь метод formatAmount форматирует сумму, разделяя ее средним математическим пробелом.<br />

### Patch Changes

### [#320](https://github.com/core-ds/core-components/pull/320)

- Скрыт нативный спиннер (стрелочки) у компонента Input при type='number'

- Обновлены зависимости
    - input@11.0.1
    - with-suffix@4.0.12

## 7.0.0

### Major Changes

### [#286](https://github.com/core-ds/core-components/pull/286)

- Новые стили инпутов в теме default (все компоненты на основе FormControl, включая Select)
- Исправлен отступ до hint в SliderInput (уменьшился на 2px)<br />

### Patch Changes

- Обновлены зависимости
    - input@11.0.0
    - with-suffix@4.0.11

## 6.1.7

### Patch Changes

- Обновлены зависимости
    - input@10.2.5
    - with-suffix@4.0.10

## 6.1.6

### Patch Changes

- [#282](https://github.com/core-ds/core-components/pull/282): Обновление vars из последней версии ui-primitives, удалены deprecated цвета и миксины типографики. Thanks [@Valeri8888](https://github.com/Valeri8888)
    - @alfalab/core-components-input@10.2.4
    - @alfalab/core-components-with-suffix@4.0.9

## 6.1.5

### Patch Changes

- Updated dependencies [[#208](https://github.com/core-ds/core-components/pull/208)]
    - @alfalab/core-components-input@10.2.3
    - @alfalab/core-components-with-suffix@4.0.8

## 6.1.4

### Patch Changes

- [#279](https://github.com/core-ds/core-components/pull/279): chore: обновились @alfalab-data и @alfalab/utils версии в зависимостях. Thanks [@EGNKupava](https://github.com/EGNKupava)

## 6.1.3

### Patch Changes

- Updated dependencies [[#189](https://github.com/core-ds/core-components/pull/189)]
    - @alfalab/core-components-input@10.2.2
    - @alfalab/core-components-with-suffix@4.0.7

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [6.1.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@6.1.1...@alfalab/core-components-amount-input@6.1.2) (2022-09-13)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [6.1.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@6.1.0...@alfalab/core-components-amount-input@6.1.1) (2022-09-12)

**Note:** Version bump only for package @alfalab/core-components-amount-input

# [6.1.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@6.0.3...@alfalab/core-components-amount-input@6.1.0) (2022-09-02)

### Features

- testing-library versions update ([#216](https://github.com/core-ds/core-components/issues/216)) ([33b6225](https://github.com/core-ds/core-components/commit/33b62259a1332f535f367502590ea37e7ad051d4))

## [6.0.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@6.0.2...@alfalab/core-components-amount-input@6.0.3) (2022-08-31)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [6.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@6.0.1...@alfalab/core-components-amount-input@6.0.2) (2022-08-29)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [6.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@6.0.0...@alfalab/core-components-amount-input@6.0.1) (2022-08-19)

**Note:** Version bump only for package @alfalab/core-components-amount-input

# [6.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.7.2...@alfalab/core-components-amount-input@6.0.0) (2022-08-17)

### Features

- removed dist directory in published packages ([#200](https://github.com/core-ds/core-components/issues/200)) ([8af8fee](https://github.com/core-ds/core-components/commit/8af8fee53ca0bd19fa2d1ca1422e0df23096e2c8))

### BREAKING CHANGES

- Изменена директория расположения индексных файлов в опубликованных пакетах (удалена
  директория dist)

## [5.7.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.7.1...@alfalab/core-components-amount-input@5.7.2) (2022-08-17)

### Bug Fixes

- returned dist directory ([#199](https://github.com/core-ds/core-components/issues/199)) ([fabc15e](https://github.com/core-ds/core-components/commit/fabc15effa1457ca65ec7238206f1b1fc2a2a613))

## [5.7.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.7.0...@alfalab/core-components-amount-input@5.7.1) (2022-08-11)

**Note:** Version bump only for package @alfalab/core-components-amount-input

# [5.7.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.6.4...@alfalab/core-components-amount-input@5.7.0) (2022-08-04)

### Features

- react 18 support ([#159](https://github.com/core-ds/core-components/issues/159)) ([2e6693c](https://github.com/core-ds/core-components/commit/2e6693c62f534e333aadb7d3fff4ffd78ac84c63))

## [5.6.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.6.3...@alfalab/core-components-amount-input@5.6.4) (2022-07-25)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [5.6.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.6.2...@alfalab/core-components-amount-input@5.6.3) (2022-07-18)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [5.6.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.6.1...@alfalab/core-components-amount-input@5.6.2) (2022-07-15)

### Bug Fixes

- bump packages version ([#153](https://github.com/core-ds/core-components/issues/153)) ([fd3e082](https://github.com/core-ds/core-components/commit/fd3e08205672129cdce04e1000c673f2cd9c10da))

## [5.6.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.6.0...@alfalab/core-components-amount-input@5.6.1) (2022-07-14)

**Note:** Version bump only for package @alfalab/core-components-amount-input

# [5.6.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.5.0...@alfalab/core-components-amount-input@5.6.0) (2022-06-28)

### Features

- circumflexus retrieval ([#57](https://github.com/core-ds/core-components/issues/57)) ([3820da8](https://github.com/core-ds/core-components/commit/3820da818bcdcbee6904c648b3e29c3c828fe202))

# [5.5.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.4.8...@alfalab/core-components-amount-input@5.5.0) (2022-06-24)

### Features

- **amount-input:** added functionality to enter negative values ([#106](https://github.com/core-ds/core-components/issues/106)) ([d6b6ca7](https://github.com/core-ds/core-components/commit/d6b6ca71d87b5c4c62d2e87cdbe9d1ff035852c4))

## [5.4.8](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.4.7...@alfalab/core-components-amount-input@5.4.8) (2022-06-23)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [5.4.7](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.4.6...@alfalab/core-components-amount-input@5.4.7) (2022-06-08)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [5.4.6](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.4.5...@alfalab/core-components-amount-input@5.4.6) (2022-06-03)

**Note:** Version bump only for package @alfalab/core-components-amount-input

# [5.4.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.3.15...@alfalab/core-components-amount-input@5.4.0) (2022-03-04)

### Features

- Исправить импорты в сторях. ([#998](https://github.com/core-ds/core-components/issues/998)) ([e6a654a](https://github.com/core-ds/core-components/commit/e6a654a0599451c7d149484cb61d8067eed083b7))

## [5.3.15](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.3.14...@alfalab/core-components-amount-input@5.3.15) (2022-02-17)

### Bug Fixes

- imports for glyph icons ([#994](https://github.com/core-ds/core-components/issues/994)) ([8e807f2](https://github.com/core-ds/core-components/commit/8e807f26abf0f942fe8eadbd201caecb297b35dc))

## [5.3.14](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.3.13...@alfalab/core-components-amount-input@5.3.14) (2022-02-15)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [5.3.13](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.3.12...@alfalab/core-components-amount-input@5.3.13) (2022-02-09)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [5.3.12](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.3.11...@alfalab/core-components-amount-input@5.3.12) (2022-02-03)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [5.3.11](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.3.10...@alfalab/core-components-amount-input@5.3.11) (2022-02-02)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [5.3.10](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.3.9...@alfalab/core-components-amount-input@5.3.10) (2022-01-17)

### Bug Fixes

- **amount-input:** позволяем использовать строки, не рисуем 0 если передана пустая строка ([#941](https://github.com/core-ds/core-components/issues/941)) ([51c954f](https://github.com/core-ds/core-components/commit/51c954f238e7dbdbdbbd517e81e0e944f880ded6))

## [5.3.9](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.3.8...@alfalab/core-components-amount-input@5.3.9) (2021-12-29)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [5.3.8](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.3.7...@alfalab/core-components-amount-input@5.3.8) (2021-12-14)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [5.3.7](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.3.6...@alfalab/core-components-amount-input@5.3.7) (2021-12-08)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [5.3.6](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.3.5...@alfalab/core-components-amount-input@5.3.6) (2021-12-08)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [5.3.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.3.4...@alfalab/core-components-amount-input@5.3.5) (2021-12-08)

### Bug Fixes

- актуализируем @alfalab/utils ([#897](https://github.com/core-ds/core-components/issues/897)) ([30fb88e](https://github.com/core-ds/core-components/commit/30fb88eee36f68cabf80069e5125d911fabde4a5))

## [5.3.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.3.3...@alfalab/core-components-amount-input@5.3.4) (2021-11-26)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [5.3.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.3.2...@alfalab/core-components-amount-input@5.3.3) (2021-11-16)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [5.3.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.3.1...@alfalab/core-components-amount-input@5.3.2) (2021-10-15)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [5.3.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.3.0...@alfalab/core-components-amount-input@5.3.1) (2021-10-11)

**Note:** Version bump only for package @alfalab/core-components-amount-input

# [5.3.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.2.4...@alfalab/core-components-amount-input@5.3.0) (2021-09-14)

### Features

- change error type to ReactNode ([#825](https://github.com/core-ds/core-components/issues/825)) ([c6d95c1](https://github.com/core-ds/core-components/commit/c6d95c1c6239f2b2a3bf2c1639554d8500e794f3))

## [5.2.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.2.3...@alfalab/core-components-amount-input@5.2.4) (2021-08-27)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [5.2.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.2.2...@alfalab/core-components-amount-input@5.2.3) (2021-08-23)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [5.2.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.2.1...@alfalab/core-components-amount-input@5.2.2) (2021-08-23)

### Bug Fixes

- **form-control:** l size offset between value and label (PDS-270) ([#781](https://github.com/core-ds/core-components/issues/781)) ([311f8a0](https://github.com/core-ds/core-components/commit/311f8a0eaa97cf7d0c89d4a3cdfc443aef2d763c))
- **input:** smart error icon ([#746](https://github.com/core-ds/core-components/issues/746)) ([f1950d6](https://github.com/core-ds/core-components/commit/f1950d6d516d17d993f0865c10390b6301bb2707)), closes [#782](https://github.com/core-ds/core-components/issues/782)

## [5.2.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.2.0...@alfalab/core-components-amount-input@5.2.1) (2021-08-11)

**Note:** Version bump only for package @alfalab/core-components-amount-input

# [5.2.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.1.0...@alfalab/core-components-amount-input@5.2.0) (2021-08-04)

### Features

- add mods colors ([#770](https://github.com/core-ds/core-components/issues/770)) ([fe985f4](https://github.com/core-ds/core-components/commit/fe985f467b4d47a5152e168d2ab3846872d1a574))

# [5.1.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.0.3...@alfalab/core-components-amount-input@5.1.0) (2021-08-03)

### Bug Fixes

- **amount-input:** remove caret-color override ([#773](https://github.com/core-ds/core-components/issues/773)) ([93311d0](https://github.com/core-ds/core-components/commit/93311d0a8e170c14c6cbfa28414d2538f78ddd3f))

### Features

- **amount-input:** add integers only mode ([#766](https://github.com/core-ds/core-components/issues/766)) ([27a2535](https://github.com/core-ds/core-components/commit/27a2535f2de8d787e666c08a8fbfeb67d762f9a1))
- **amount-input:** allow to use custom suffix ([#767](https://github.com/core-ds/core-components/issues/767)) ([27d9d02](https://github.com/core-ds/core-components/commit/27d9d02fb619fa5946fb3cb678d9b742d74a745b))

## [5.0.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.0.2...@alfalab/core-components-amount-input@5.0.3) (2021-07-23)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [5.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.0.1...@alfalab/core-components-amount-input@5.0.2) (2021-07-19)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [5.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@5.0.0...@alfalab/core-components-amount-input@5.0.1) (2021-07-09)

**Note:** Version bump only for package @alfalab/core-components-amount-input

# [5.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@4.0.20...@alfalab/core-components-amount-input@5.0.0) (2021-07-08)

### Features

- upgrade storybook ([#696](https://github.com/core-ds/core-components/issues/696))

## [4.0.20](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@4.0.19...@alfalab/core-components-amount-input@4.0.20) (2021-06-22)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [4.0.19](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@4.0.18...@alfalab/core-components-amount-input@4.0.19) (2021-05-31)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [4.0.18](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@4.0.17...@alfalab/core-components-amount-input@4.0.18) (2021-05-25)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [4.0.17](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@4.0.16...@alfalab/core-components-amount-input@4.0.17) (2021-05-25)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [4.0.16](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@4.0.15...@alfalab/core-components-amount-input@4.0.16) (2021-05-18)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [4.0.15](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@4.0.14...@alfalab/core-components-amount-input@4.0.15) (2021-05-07)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [4.0.14](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@4.0.13...@alfalab/core-components-amount-input@4.0.14) (2021-04-26)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [4.0.13](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@4.0.12...@alfalab/core-components-amount-input@4.0.13) (2021-04-20)

### Bug Fixes

- **amount-input:** fix float in amount input ([a9e1802](https://github.com/core-ds/core-components/commit/a9e180285073e29a05703a991c946e2c1247177a))

## [4.0.12](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@4.0.11...@alfalab/core-components-amount-input@4.0.12) (2021-04-09)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [4.0.11](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@4.0.10...@alfalab/core-components-amount-input@4.0.11) (2021-04-01)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [4.0.10](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@4.0.9...@alfalab/core-components-amount-input@4.0.10) (2021-03-30)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [4.0.9](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@4.0.8...@alfalab/core-components-amount-input@4.0.9) (2021-03-24)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [4.0.8](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@4.0.7...@alfalab/core-components-amount-input@4.0.8) (2021-03-19)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [4.0.7](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@4.0.5...@alfalab/core-components-amount-input@4.0.7) (2021-03-18)

### Bug Fixes

- one more sborka bug ([#579](https://github.com/core-ds/core-components/issues/579)) ([9fbe0be](https://github.com/core-ds/core-components/commit/9fbe0beca56ec5971de78b3f6cda25305b260efc))

## [4.0.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@4.0.3...@alfalab/core-components-amount-input@4.0.5) (2021-03-16)

### Bug Fixes

- border-radius in packages ([781749e](https://github.com/core-ds/core-components/commit/781749ef38aefd5a6707ac56d2e297dce9f3e073))

## [4.0.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@4.0.2...@alfalab/core-components-amount-input@4.0.3) (2021-03-15)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [4.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@4.0.1...@alfalab/core-components-amount-input@4.0.2) (2021-03-14)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [4.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@4.0.0...@alfalab/core-components-amount-input@4.0.1) (2021-03-10)

**Note:** Version bump only for package @alfalab/core-components-amount-input

# [4.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@3.3.7...@alfalab/core-components-amount-input@4.0.0) (2021-03-04)

### Features

- **amount-input:** changed size L (72 → 64), added size XL (72) ([a2c0b7c](https://github.com/core-ds/core-components/commit/a2c0b7ce6c208183897064cd6235d69445e3afe5))

### BREAKING CHANGES

- **amount-input:** size L changed to size XL

## [3.3.7](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@3.3.6...@alfalab/core-components-amount-input@3.3.7) (2021-03-03)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [3.3.6](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@3.3.5...@alfalab/core-components-amount-input@3.3.6) (2021-03-03)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [3.3.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@3.3.4...@alfalab/core-components-amount-input@3.3.5) (2021-03-03)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [3.3.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@3.3.3...@alfalab/core-components-amount-input@3.3.4) (2021-02-20)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [3.3.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@3.3.2...@alfalab/core-components-amount-input@3.3.3) (2021-02-19)

**Note:** Version bump only for package @alfalab/core-components-amount-input

## [3.3.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-amount-input@3.3.1...@alfalab/core-components-amount-input@3.3.2) (2021-02-18)

### Bug Fixes

- update versions ([#525](https://github.com/core-ds/core-components/issues/525)) ([31b2e4c](https://github.com/core-ds/core-components/commit/31b2e4c92fde6e2b63a3391a4e053cd328e93e70))
