# @alfalab/core-components-toast-plate

## 9.1.14

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-status-badge@3.0.4

## 9.1.13

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-icon-button@8.0.17

## 9.1.12

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-icon-button@8.0.16

## 9.1.11

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-icon-button@8.0.15

## 9.1.10

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-icon-button@8.0.14

## 9.1.9

### Patch Changes

<sup><time>27.10.2026</time></sup>

#### [#2428](https://github.com/core-ds/core-components/pull/2428)

##### InternationalPhoneInput, NavigationBarPrivate, UniversalDateInput, FileUploadItemV1, DateRangeInput, FileUploadItem, IntlPhoneInput, SelectWithTags, ConfirmationV1, DateTimeInput, CalendarInput, NavigationBar, PasswordInput, PickerButton, ProductCover, SortableList, NumberInput, PassCodeV1, StatusBadge, ToastPlate, FilterTag, Pagination, Accordion, BankCard, PassCode, Calendar, Carousel, Collapse, Dropzone, Gallery, Attach, Select, Input, Plate, Tabs, Tag

- Обновление зависимостей

#### Обновлены зависимости

- @alfalab/core-components-shared@2.4.0
- @alfalab/core-components-status-badge@3.0.3
- @alfalab/core-components-mq@6.0.10
- @alfalab/core-components-icon-button@8.0.13

## 9.1.8

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.3.0
- @alfalab/core-components-mq@6.0.9
- @alfalab/core-components-icon-button@8.0.12

## 9.1.7

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.4
- @alfalab/core-components-mq@6.0.8
- @alfalab/core-components-icon-button@8.0.11

## 9.1.6

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.3
- @alfalab/core-components-mq@6.0.7
- @alfalab/core-components-icon-button@8.0.10

## 9.1.5

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.2
- @alfalab/core-components-mq@6.0.6
- @alfalab/core-components-icon-button@8.0.9

## 9.1.4

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-icon-button@8.0.8

## 9.1.3

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.1
- @alfalab/core-components-mq@6.0.5
- @alfalab/core-components-icon-button@8.0.7

## 9.1.2

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-shared@2.2.0
- @alfalab/core-components-mq@6.0.4
- @alfalab/core-components-icon-button@8.0.6

## 9.1.1

### Patch Changes

#### Обновлены зависимости

- @alfalab/core-components-icon-button@8.0.5

## 9.1.0

### Minor Changes

<sup><time>10.04.2026</time></sup>

#### [#2156](https://github.com/core-ds/core-components/pull/2156)

##### ToastPlate

- Добавлен пропс `closerProps`, с помощью которого можно управлять параметрами кнопки "закрыть" (как новыми так и старыми)

Значения по умолчанию

```
closerProps = {
    hasCloser: false,
    closerWrapperClassName: undefined,
    closerClassName: undefined,
    divider: true,
    view: 'primary'
}
```

Пропсы `hasCloser`, `closerWrapperClassName`, `closerClassName` - отмечены как `deprecated` и будут удалены в будущих версиях. Используйте их в составе `closerProps`

## 9.0.4

### Patch Changes

<sup><time>06.03.2026</time></sup>

#### [#2102](https://github.com/core-ds/core-components/pull/2102)

##### Vars

- Удален файл `no-typography-index.css`

- Обновлены зависимости
    - @alfalab/core-components-status-badge@3.0.2
    - @alfalab/core-components-icon-button@8.0.4
    - @alfalab/core-components-shared@2.1.1
    - @alfalab/core-components-mq@6.0.3

## 9.0.3

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-icon-button@8.0.3

## 9.0.2

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-shared@2.1.0
    - @alfalab/core-components-mq@6.0.2
    - @alfalab/core-components-icon-button@8.0.2

## 9.0.1

### Patch Changes

<sup><time>05.02.2026</time></sup>

#### [#2047](https://github.com/core-ds/core-components/pull/2047)

- Корректная версия `alfasans`-пакетов в `package.json`

- Обновлены зависимости
    - @alfalab/core-components-icon-button@8.0.1
    - @alfalab/core-components-mq@6.0.1
    - @alfalab/core-components-shared@2.0.1
    - @alfalab/core-components-status-badge@3.0.1

## 9.0.0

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

#### [#1643](https://github.com/core-ds/core-components/pull/1643)

##### ToastPlate

- Удалены параметры `negative | positive | attention` для пропса badge, которые были помечены как `deprecated` в `core-components@45.x.x`
- Исправление экспорта модификатора dataTestId

<sup><time>04.02.2026</time></sup>

#### [#1989](https://github.com/core-ds/core-components/pull/1989)

- Добавлен вариант пакета со шрифтом `Alfa Interface Sans`

### Minor Changes

<sup><time>04.02.2026</time></sup>

#### [#2009](https://github.com/core-ds/core-components/pull/2009)

##### ToastPlate, ToastPlate{Desktop,Mobile}

- Добавлен проп `boldTitle` для управления жирностью заголовка

### Patch Changes

<sup><time>04.02.2026</time></sup>

#### [#1898](https://github.com/core-ds/core-components/pull/1898)

- Обновление `@alfalab/icons-*` библиотек

<sup><time>04.02.2026</time></sup>

#### [#1898](https://github.com/core-ds/core-components/pull/1898)

- Добавлена поддержка `React@19.0.0`

- Обновлены зависимости
    - @alfalab/core-components-status-badge@3.0.0
    - @alfalab/core-components-icon-button@8.0.0
    - @alfalab/core-components-shared@2.0.0
    - @alfalab/core-components-mq@6.0.0

## 8.0.5

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-icon-button@7.0.5

## 8.0.4

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-icon-button@7.0.4

## 8.0.3

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-icon-button@7.0.3

## 8.0.2

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-shared@1.1.1
    - @alfalab/core-components-mq@5.0.2
    - @alfalab/core-components-icon-button@7.0.2

## 8.0.1

### Patch Changes

<sup><time>26.08.2025</time></sup>

#### [#1820](https://github.com/core-ds/core-components/pull/1820)

- Обновлены `@alfalab/icons-*` пакеты

- Обновлены зависимости
    - @alfalab/core-components-status-badge@2.0.1
    - @alfalab/core-components-icon-button@7.0.1
    - @alfalab/core-components-shared@1.1.0
    - @alfalab/core-components-mq@5.0.1

## 8.0.0

### Major Changes

<sup><time>05.08.2025</time></sup>

#### [#1611](https://github.com/core-ds/core-components/pull/1611)

Обновлена сборка.

Добавлены пропущенные зависимости.

Синхронизированы версии зависимостей.

### Patch Changes

- Обновлены зависимости
    - @alfalab/core-components-icon-button@7.0.0
    - @alfalab/core-components-mq@5.0.0
    - @alfalab/core-components-shared@1.0.0
    - @alfalab/core-components-status-badge@2.0.0

## 7.3.14

### Patch Changes

- Обновлены зависимости
    - shared@0.18.0
    - icon-button@6.11.13

## 7.3.13

### Patch Changes

- Обновлены зависимости
    - shared@0.17.1
    - icon-button@6.11.12

## 7.3.12

### Patch Changes

- Обновлены зависимости
    - shared@0.17.0
    - icon-button@6.11.11

## 7.3.11

### Patch Changes

- Обновлены зависимости
    - icon-button@6.11.10

## 7.3.10

### Patch Changes

- Обновлены зависимости
    - icon-button@6.11.9

## 7.3.9

### Patch Changes

- Обновлены зависимости
    - shared@0.16.0
    - icon-button@6.11.8

## 7.3.8

### Patch Changes

- Обновлены зависимости
    - shared@0.15.0
    - icon-button@6.11.7

## 7.3.7

### Patch Changes

<sup><time>09.01.2025</time></sup>

### [#1461](https://github.com/core-ds/core-components/pull/1461)

- Обновление зависимостей

- Обновлены зависимости
    - icon-button@6.11.6
    - status-badge@1.2.3

## 7.3.6

### Patch Changes

- Обновлены зависимости
    - icon-button@6.11.5
    - mq@4.4.1
    - shared@0.14.1
    - status-badge@1.2.2

## 7.3.5

### Patch Changes

<sup><time>13.12.2024</time></sup>

### [#1478](https://github.com/core-ds/core-components/pull/1478)

- Вендор classnames обновлён 2.3.1 -> 2.5.1

<sup><time>13.12.2024</time></sup>

### [#1486](https://github.com/core-ds/core-components/pull/1486)

- Добавлены sideEffects: false. Помогает бандлерам убирать неиспользуемые части кода при сборке (treeshake). Часть 2.

- Обновлены зависимости
    - icon-button@6.11.4
    - status-badge@1.2.1

## 7.3.4

### Patch Changes

- Обновлены зависимости
    - icon-button@6.11.3

## 7.3.3

### Patch Changes

- Обновлены зависимости
    - mq@4.4.0
    - icon-button@6.11.2

## 7.3.2

### Patch Changes

- Обновлены зависимости
    - shared@0.14.0
    - icon-button@6.11.1

## 7.3.1

### Patch Changes

- Обновлены зависимости
    - icon-button@6.11.0

## 7.3.0

### Minor Changes

<sup><time>20.09.2024</time></sup>

### [#1213](https://github.com/core-ds/core-components/pull/1213)

- Добавлена возможность глобального переопределения breakpoint компонентов [Документация](https://core-ds.github.io/core-components/master/?path=/docs/instructions-breakpoints--docs)

### Patch Changes

- Обновлены зависимости
    - shared@0.13.0
    - icon-button@6.10.1

## 7.2.3

### Patch Changes

- Обновлены зависимости
    - icon-button@6.10.0

## 7.2.2

### Patch Changes

- Обновлены зависимости
    - icon-button@6.9.1

## 7.2.1

### Patch Changes

<sup><time>13.09.2024</time></sup>

### [#1358](https://github.com/core-ds/core-components/pull/1358)

- Обновлены наименования переменных скругления

<sup><time>13.09.2024</time></sup>

### [#1370](https://github.com/core-ds/core-components/pull/1370)

- Заменили числовые значения на переменные отступов

- Обновлены зависимости
    - icon-button@6.9.0

## 7.2.0

### Minor Changes

<sup><time>10.09.2024</time></sup>

### [#1347](https://github.com/core-ds/core-components/pull/1347)

- Добавлена сборка moderncssm (ES2020, esm, сырые css-модули, отключен импорт базовых токенов)

### Patch Changes

- Обновлены зависимости
    - icon-button@6.8.0
    - status-badge@1.2.0

## 7.1.3

### Patch Changes

<sup><time>04.09.2024</time></sup>

### [#1356](https://github.com/core-ds/core-components/pull/1356)

- Обновлены наименования переменных отступов

- Обновлены зависимости
    - icon-button@6.7.5

## 7.1.2

### Patch Changes

<sup><time>16.08.2024</time></sup>

### [#1333](https://github.com/core-ds/core-components/pull/1333)

#### pattern-lock

- Добавлен пропс `disabled`, который позволяет отключать взаимодействие с компонентом

#### pass-code

- Добавлен атрибут `title` с описанием кнопки удаления введенных символов
- Добавлен пропс `rightAddonsTitle`, который позволяет добавлять атрибут `title` для передаваемого аддона

#### toast-plate

- Добавлены атрибуты для улучшения доступности компонента

#### password-input

- Добавлен атрибут `title` с описанием кнопки скрытия / показа введенного пароля

## 7.1.1

### Patch Changes

- Обновлены зависимости
    - icon-button@6.7.4

## 7.1.0

### Minor Changes

<sup><time>16.07.2024</time></sup>

### [#1291](https://github.com/core-ds/core-components/pull/1291)

- Добавлен пропс defaultMatchMediaValue. С помощью него можно задавать fallback значение для хука useMatchMedia внутри компонента.

### Patch Changes

- Обновлены зависимости
    - mq@4.3.0
    - icon-button@6.7.3

## 7.0.5

### Patch Changes

- Обновлены зависимости
    - icon-button@6.7.2

## 7.0.4

### Patch Changes

- Обновлены зависимости
    - icon-button@6.7.1

## 7.0.3

### Patch Changes

- Обновлены зависимости
    - icon-button@6.7.0

## 7.0.2

### Patch Changes

<sup><time>14.06.2024</time></sup>

### [#1235](https://github.com/core-ds/core-components/pull/1235)

- Добавлен параметр displayName для корректного отображения компонентов в React Devtools

- Обновлены зависимости
    - icon-button@6.6.1

## 7.0.1

### Patch Changes

- Обновлены зависимости
    - icon-button@6.6.0
    - status-badge@1.1.1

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
    - status-badge@1.1.0
    - icon-button@6.5.7

## 6.3.7

### Patch Changes

- Обновлены зависимости
    - icon-button@6.5.6

## 6.3.6

### Patch Changes

- Обновлены зависимости
    - icon-button@6.5.5

## 6.3.5

### Patch Changes

- Обновлены зависимости
    - icon-button@6.5.4

## 6.3.4

### Patch Changes

- Обновлены зависимости
    - icon-button@6.5.3

## 6.3.3

### Patch Changes

- Обновлены зависимости
    - icon-button@6.5.2

## 6.3.2

### Patch Changes

- Обновлены зависимости
    - badge@5.5.1

## 6.3.1

### Patch Changes

- Обновлены зависимости
    - icon-button@6.5.1

## 6.3.0

### Minor Changes

### [#1007](https://github.com/core-ds/core-components/pull/1007)

- Обновлена зависимость @alfalab/icons-glyph

### Patch Changes

- Обновлены зависимости
    - badge@5.5.0
    - icon-button@6.5.0

## 6.2.0

### Minor Changes

### [#977](https://github.com/core-ds/core-components/pull/977)

- В компонентах Backdrop, BaseModal, BottomSheet, Modal, NavigationBar, Popover, Select, SelectWithTags, SidePanel, ToastPlate и Tooltip цветовые токены изменены на новые (синхронизация и обновление цветовых токенов в рамках перевода их значений на базовую палитру)

### Patch Changes

- Обновлены зависимости
    - badge@5.4.0
    - icon-button@6.4.3

## 6.1.3

### Patch Changes

### [#987](https://github.com/core-ds/core-components/pull/987)

- Немного изменена структура файлов в пакетах для корректной сборки в vite

- Обновлены зависимости
    - icon-button@6.4.2

## 6.1.2

### Patch Changes

- Обновлены зависимости
    - icon-button@6.4.1

## 6.1.1

### Patch Changes

- Обновлены зависимости
    - badge@5.3.0
    - icon-button@6.4.0

## 6.1.0

### Minor Changes

### [#944](https://github.com/core-ds/core-components/pull/944)

- Добавлен package.json с module полем в mobile, desktop, shared точки входа

### Patch Changes

- Обновлены зависимости
    - icon-button@6.3.2

## 6.0.7

### Patch Changes

- Обновлены зависимости
    - icon-button@6.3.1

## 6.0.6

### Patch Changes

- Обновлены зависимости
    - icon-button@6.3.0

## 6.0.5

### Patch Changes

- Обновлены зависимости
    - icon-button@6.2.5

## 6.0.4

### Patch Changes

- Обновлены зависимости
    - icon-button@6.2.4

## 6.0.3

### Patch Changes

- Обновлены зависимости
    - icon-button@6.2.3

## 6.0.2

### Patch Changes

- Обновлены зависимости
    - icon-button@6.2.2

## 6.0.1

### Patch Changes

- Обновлены зависимости
    - icon-button@6.2.1

## 6.0.0

### Major Changes

### [#742](https://github.com/core-ds/core-components/pull/742)

- Для компонента ToastPlate добавлены мобильная и адаптивная версии компонента. Responsive компонент теперь экспортируется из индексного файла

### Minor Changes

### [#713](https://github.com/core-ds/core-components/pull/713)

- Теперь каждый пакет публикуется с исходниками

### Patch Changes

- Обновлены зависимости
    - badge@5.2.0
    - icon-button@6.2.0
    - mq@4.2.0

## 5.1.24

### Patch Changes

### [#766](https://github.com/core-ds/core-components/pull/766)

- Удален скрипт отправки статистики (send-stats)

- Обновлены зависимости
    - badge@5.1.1
    - icon-button@6.1.3

## 5.1.23

### Patch Changes

- Обновлены зависимости
    - icon-button@6.1.2

## 5.1.22

### Patch Changes

- Обновлены зависимости
    - icon-button@6.1.1

## 5.1.21

### Patch Changes

### [#635](https://github.com/core-ds/core-components/pull/635)

- Обновлена версия пакета @alfalab/icons-glyph в зависимостях

- Обновлены зависимости
    - icon-button@6.1.0

## 5.1.20

### Patch Changes

- Обновлены зависимости
    - icon-button@6.0.12

## 5.1.19

### Patch Changes

- Обновлены зависимости
    - icon-button@6.0.11

## 5.1.18

### Patch Changes

- Обновлены зависимости
    - icon-button@6.0.10

## 5.1.17

### Patch Changes

- Обновлены зависимости
    - badge@5.1.0

## 5.1.16

### Patch Changes

### [#588](https://github.com/core-ds/core-components/pull/588)

- Добавлен \_\_esModule в cjs экспорт

- Обновлены зависимости
    - badge@5.0.2
    - icon-button@6.0.9

## 5.1.15

### Patch Changes

### [#595](https://github.com/core-ds/core-components/pull/595)

- Добавлены пропы closerClassName и closerWrapperClassname

## 5.1.14

### Patch Changes

- Обновлены зависимости
    - icon-button@6.0.8

## 5.1.13

### Patch Changes

### [#526](https://github.com/core-ds/core-components/pull/526)

- В зависимости добавлена библиотека tslib

- Обновлены зависимости
    - badge@5.0.1
    - icon-button@6.0.7

## 5.1.12

### Patch Changes

- Обновлены зависимости
    - icon-button@6.0.6

## 5.1.11

### Patch Changes

- Обновлены зависимости
    - icon-button@6.0.5

## 5.1.10

### Patch Changes

- Обновлены зависимости
    - icon-button@6.0.4

## 5.1.9

### Patch Changes

- Обновлены зависимости
    - icon-button@6.0.3

## 5.1.8

### Patch Changes

### [#396](https://github.com/core-ds/core-components/pull/396)

- Обновлена версия пакета @alfalab/icons-glyph в зависимостях

- Обновлены зависимости
    - badge@5.0.0

## 5.1.7

### Patch Changes

### [#418](https://github.com/core-ds/core-components/pull/418)

- Исправлена проблема с default-импортом в cjs форматах

- Обновлены зависимости
    - badge@4.0.4
    - icon-button@6.0.2

## 5.1.6

### Patch Changes

- Обновлены зависимости
    - icon-button@6.0.1

## 5.1.5

### Patch Changes

- Обновлены зависимости
    - badge@4.0.3

## 5.1.4

### Patch Changes

### [#292](https://github.com/core-ds/core-components/pull/292)

- Новые стили кнопок в теме default
- Новый вид состояния loading во всех темах (Loader заменён на Spinner)<br />
- Исправлена высота кнопки ghost в размерах s/m/l/xl (увеличилась на 4px)<br />
- Исправлена ширина кнопок secondary/tertiary (уменьшилась на 2px)<br />

- Обновлены зависимости
    - icon-button@6.0.0

## 5.1.3

### Patch Changes

- @alfalab/core-components-icon-button@5.0.5

## 5.1.2

### Patch Changes

- [#208](https://github.com/core-ds/core-components/pull/208): Обновлён лого в BankCard. Thanks [@reabiliti](https://github.com/reabiliti)
  Обновлены версии зависимостей с иконками (icons-logotype/icons-classic/icons-glyph/icons-flag)
- Updated dependencies [[#284](https://github.com/core-ds/core-components/pull/284)]
    - @alfalab/core-components-badge@4.0.2

## 5.1.1

### Patch Changes

- [#189](https://github.com/core-ds/core-components/pull/189): Обновлена зависимость @alfalab/icons-glyph. Thanks [@blackraydev](https://github.com/blackraydev)
- [#261](https://github.com/core-ds/core-components/pull/261): Обновлены внутренние зависимости. Thanks [@Lacronts](https://github.com/Lacronts)

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [5.1.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@5.0.3...@alfalab/core-components-toast-plate@5.1.0) (2022-09-12)

### Features

- **toast-plate:** added inverted views ([#243](https://github.com/core-ds/core-components/issues/243)) ([a527d15](https://github.com/core-ds/core-components/commit/a527d152ab0705b429180ffe009886ff8920686a))

## [5.0.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@5.0.2...@alfalab/core-components-toast-plate@5.0.3) (2022-09-02)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [5.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@5.0.1...@alfalab/core-components-toast-plate@5.0.2) (2022-08-31)

### Bug Fixes

- fixed missing css vars ([#227](https://github.com/core-ds/core-components/issues/227)) ([42912d3](https://github.com/core-ds/core-components/commit/42912d306657490e8c7f577cb53120767d503fcb))

## [5.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@5.0.0...@alfalab/core-components-toast-plate@5.0.1) (2022-08-19)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

# [5.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.4.2...@alfalab/core-components-toast-plate@5.0.0) (2022-08-17)

### Features

- removed dist directory in published packages ([#200](https://github.com/core-ds/core-components/issues/200)) ([8af8fee](https://github.com/core-ds/core-components/commit/8af8fee53ca0bd19fa2d1ca1422e0df23096e2c8))

### BREAKING CHANGES

- Изменена директория расположения индексных файлов в опубликованных пакетах (удалена
  директория dist)

## [4.4.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.4.1...@alfalab/core-components-toast-plate@4.4.2) (2022-08-17)

### Bug Fixes

- returned dist directory ([#199](https://github.com/core-ds/core-components/issues/199)) ([fabc15e](https://github.com/core-ds/core-components/commit/fabc15effa1457ca65ec7238206f1b1fc2a2a613))

## [4.4.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.4.0...@alfalab/core-components-toast-plate@4.4.1) (2022-08-11)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

# [4.4.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.3.3...@alfalab/core-components-toast-plate@4.4.0) (2022-08-04)

### Features

- react 18 support ([#159](https://github.com/core-ds/core-components/issues/159)) ([2e6693c](https://github.com/core-ds/core-components/commit/2e6693c62f534e333aadb7d3fff4ffd78ac84c63))

## [4.3.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.3.2...@alfalab/core-components-toast-plate@4.3.3) (2022-07-18)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [4.3.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.3.1...@alfalab/core-components-toast-plate@4.3.2) (2022-07-15)

### Bug Fixes

- bump packages version ([#153](https://github.com/core-ds/core-components/issues/153)) ([fd3e082](https://github.com/core-ds/core-components/commit/fd3e08205672129cdce04e1000c673f2cd9c10da))

## [4.3.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.3.0...@alfalab/core-components-toast-plate@4.3.1) (2022-07-14)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

# [4.3.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.2.4...@alfalab/core-components-toast-plate@4.3.0) (2022-06-28)

### Features

- circumflexus retrieval ([#57](https://github.com/core-ds/core-components/issues/57)) ([3820da8](https://github.com/core-ds/core-components/commit/3820da818bcdcbee6904c648b3e29c3c828fe202))

## [4.2.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.2.3...@alfalab/core-components-toast-plate@4.2.4) (2022-06-24)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [4.2.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.2.2...@alfalab/core-components-toast-plate@4.2.3) (2022-06-23)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [4.2.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.2.1...@alfalab/core-components-toast-plate@4.2.2) (2022-06-20)

### Bug Fixes

- **badge:** fix classname ([#100](https://github.com/core-ds/core-components/issues/100)) ([4b5f2bc](https://github.com/core-ds/core-components/commit/4b5f2bc9ab17daf865a5515828d178eaff94bd2d))

## [4.2.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.2.0...@alfalab/core-components-toast-plate@4.2.1) (2022-06-03)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

# [4.1.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.0.18...@alfalab/core-components-toast-plate@4.1.0) (2022-03-04)

### Bug Fixes

- update glyph deps ([#1019](https://github.com/core-ds/core-components/issues/1019)) ([3e910d0](https://github.com/core-ds/core-components/commit/3e910d0801c4c46bcd399163200c1f7bfaba375e))

### Features

- Исправить импорты в сторях. ([#998](https://github.com/core-ds/core-components/issues/998)) ([e6a654a](https://github.com/core-ds/core-components/commit/e6a654a0599451c7d149484cb61d8067eed083b7))

## [4.0.18](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.0.17...@alfalab/core-components-toast-plate@4.0.18) (2022-02-17)

### Bug Fixes

- imports for glyph icons ([#994](https://github.com/core-ds/core-components/issues/994)) ([8e807f2](https://github.com/core-ds/core-components/commit/8e807f26abf0f942fe8eadbd201caecb297b35dc))

## [4.0.17](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.0.16...@alfalab/core-components-toast-plate@4.0.17) (2022-02-15)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [4.0.16](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.0.15...@alfalab/core-components-toast-plate@4.0.16) (2022-02-09)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [4.0.15](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.0.14...@alfalab/core-components-toast-plate@4.0.15) (2022-02-03)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [4.0.14](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.0.13...@alfalab/core-components-toast-plate@4.0.14) (2022-02-02)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [4.0.13](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.0.12...@alfalab/core-components-toast-plate@4.0.13) (2021-12-29)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [4.0.12](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.0.11...@alfalab/core-components-toast-plate@4.0.12) (2021-12-14)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [4.0.11](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.0.10...@alfalab/core-components-toast-plate@4.0.11) (2021-12-08)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [4.0.10](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.0.9...@alfalab/core-components-toast-plate@4.0.10) (2021-12-01)

### Bug Fixes

- **notification:** set word-break: break-word in notif ([8f7615d](https://github.com/core-ds/core-components/commit/8f7615d2f497d97c0811868e14bf4ccd51710f31))
- **notification:** убрал word-break: break-all ([db0d2b2](https://github.com/core-ds/core-components/commit/db0d2b28d12101f1a7bae395cbf17d570b88cc83))

## [4.0.9](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.0.8...@alfalab/core-components-toast-plate@4.0.9) (2021-11-26)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [4.0.8](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.0.7...@alfalab/core-components-toast-plate@4.0.8) (2021-11-16)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [4.0.7](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.0.6...@alfalab/core-components-toast-plate@4.0.7) (2021-10-25)

### Bug Fixes

- **textarea:** поправлен отступ в размере xl ([#859](https://github.com/core-ds/core-components/issues/859)) ([fcd586b](https://github.com/core-ds/core-components/commit/fcd586b03761bda053c7c3fd9381bb94227711d7))

## [4.0.6](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.0.5...@alfalab/core-components-toast-plate@4.0.6) (2021-09-14)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [4.0.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.0.4...@alfalab/core-components-toast-plate@4.0.5) (2021-08-27)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [4.0.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.0.3...@alfalab/core-components-toast-plate@4.0.4) (2021-08-04)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [4.0.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.0.2...@alfalab/core-components-toast-plate@4.0.3) (2021-07-23)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [4.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.0.1...@alfalab/core-components-toast-plate@4.0.2) (2021-07-19)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [4.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@4.0.0...@alfalab/core-components-toast-plate@4.0.1) (2021-07-09)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

# [4.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@3.0.1...@alfalab/core-components-toast-plate@4.0.0) (2021-07-08)

### Features

- upgrade storybook ([#696](https://github.com/core-ds/core-components/issues/696))

## [3.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@3.0.0...@alfalab/core-components-toast-plate@3.0.1) (2021-05-31)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

# [3.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@2.3.4...@alfalab/core-components-toast-plate@3.0.0) (2021-05-25)

### Features

- **button:** add inverted ([#649](https://github.com/core-ds/core-components/issues/649)) ([be321b0](https://github.com/core-ds/core-components/commit/be321b07e99d20824138ad65141f3fbed1b6e315)), closes [#658](https://github.com/core-ds/core-components/issues/658) [#657](https://github.com/core-ds/core-components/issues/657)

### BREAKING CHANGES

- **button:** remove inverted themes

## [2.3.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@2.3.3...@alfalab/core-components-toast-plate@2.3.4) (2021-05-25)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [2.3.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@2.3.2...@alfalab/core-components-toast-plate@2.3.3) (2021-05-18)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [2.3.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@2.3.1...@alfalab/core-components-toast-plate@2.3.2) (2021-05-07)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [2.3.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@2.3.0...@alfalab/core-components-toast-plate@2.3.1) (2021-05-05)

### Bug Fixes

- **toast-plate:** fix cross color ([#642](https://github.com/core-ds/core-components/issues/642)) ([96a17fd](https://github.com/core-ds/core-components/commit/96a17fdcd28a37519845d5a0c40809f107e3031f))

# [2.3.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@2.2.9...@alfalab/core-components-toast-plate@2.3.0) (2021-04-26)

### Features

- **vars:** fresh colors ([10907ec](https://github.com/core-ds/core-components/commit/10907eca0f5556795529a90b41d2bc663ea01dfe))

## [2.2.9](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@2.2.8...@alfalab/core-components-toast-plate@2.2.9) (2021-04-01)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [2.2.8](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@2.2.7...@alfalab/core-components-toast-plate@2.2.8) (2021-03-30)

### Bug Fixes

- **toast-plate:** fix children margin ([#583](https://github.com/core-ds/core-components/issues/583)) ([3b2a964](https://github.com/core-ds/core-components/commit/3b2a96408c56a08eb8796c83a344df20bd4ae032))

## [2.2.7](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@2.2.6...@alfalab/core-components-toast-plate@2.2.7) (2021-03-30)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [2.2.6](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@2.2.5...@alfalab/core-components-toast-plate@2.2.6) (2021-03-24)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [2.2.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@2.2.4...@alfalab/core-components-toast-plate@2.2.5) (2021-03-19)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [2.2.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@2.2.2...@alfalab/core-components-toast-plate@2.2.4) (2021-03-18)

### Bug Fixes

- one more sborka bug ([#579](https://github.com/core-ds/core-components/issues/579)) ([9fbe0be](https://github.com/core-ds/core-components/commit/9fbe0beca56ec5971de78b3f6cda25305b260efc))

## [2.2.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@2.2.0...@alfalab/core-components-toast-plate@2.2.2) (2021-03-16)

### Bug Fixes

- border-radius in packages ([781749e](https://github.com/core-ds/core-components/commit/781749ef38aefd5a6707ac56d2e297dce9f3e073))

# [2.2.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@2.1.5...@alfalab/core-components-toast-plate@2.2.0) (2021-03-15)

### Features

- **vars:** introducing border-radius vars ([1a6fb28](https://github.com/core-ds/core-components/commit/1a6fb287bcfab50048c3a9100645b4dee8cd3395))

## [2.1.5](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@2.1.4...@alfalab/core-components-toast-plate@2.1.5) (2021-03-14)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [2.1.4](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@2.1.3...@alfalab/core-components-toast-plate@2.1.4) (2021-03-10)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [2.1.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@2.1.2...@alfalab/core-components-toast-plate@2.1.3) (2021-03-04)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [2.1.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@2.1.1...@alfalab/core-components-toast-plate@2.1.2) (2021-03-03)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [2.1.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@2.1.0...@alfalab/core-components-toast-plate@2.1.1) (2021-03-03)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

# [2.1.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@2.0.3...@alfalab/core-components-toast-plate@2.1.0) (2021-03-03)

### Features

- **vars:** 2px gap ([#544](https://github.com/core-ds/core-components/issues/544)) ([e401782](https://github.com/core-ds/core-components/commit/e40178290a02c45bd9ea23ab0deffabd74a69276))

## [2.0.3](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@2.0.2...@alfalab/core-components-toast-plate@2.0.3) (2021-02-20)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [2.0.2](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@2.0.1...@alfalab/core-components-toast-plate@2.0.2) (2021-02-19)

**Note:** Version bump only for package @alfalab/core-components-toast-plate

## [2.0.1](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@2.0.0...@alfalab/core-components-toast-plate@2.0.1) (2021-02-19)

### Bug Fixes

- **toast-plate:** polish toast-plate themes ([#527](https://github.com/core-ds/core-components/issues/527)) ([57d73d4](https://github.com/core-ds/core-components/commit/57d73d47b089997b2cc0d85e37b70f068c945e50))

# [2.0.0](https://github.com/core-ds/core-components/compare/@alfalab/core-components-toast-plate@1.1.0...@alfalab/core-components-toast-plate@2.0.0) (2021-02-18)

### Bug Fixes

- update versions ([#525](https://github.com/core-ds/core-components/issues/525)) ([31b2e4c](https://github.com/core-ds/core-components/commit/31b2e4c92fde6e2b63a3391a4e053cd328e93e70))

* Betters toasts (#521) ([628b032](https://github.com/core-ds/core-components/commit/628b032f00dc36a71563f62238bd3f559968f320)), closes [#521](https://github.com/core-ds/core-components/issues/521)

### BREAKING CHANGES

- --notification-desktop-width var removed
