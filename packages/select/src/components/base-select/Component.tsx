/* eslint-disable no-nested-ternary */
import React, {
    type AriaAttributes,
    type FocusEvent,
    forwardRef,
    type KeyboardEvent,
    type MouseEvent,
    type RefAttributes,
    useCallback,
    useEffect,
    useMemo,
    useRef,
} from 'react';
import mergeRefs from 'react-merge-refs';
import cn from 'classnames';
import { compute } from 'compute-scroll-into-view';
import {
    useCombobox,
    useMultipleSelection,
    type UseMultipleSelectionProps,
    type UseMultipleSelectionState,
} from 'downshift';

import {
    getDataTestId,
    getDirectTestId,
    isClient,
    normalizeTestId,
    programmaticFocus,
} from '@alfalab/core-components-shared';

import {
    type AnyObject,
    type OptionProps,
    type OptionShape,
    type OptionsListController,
    type OptionsListProps,
    type SearchProps,
} from '../../typings';
import {
    defaultAccessor,
    defaultFilterFn,
    defaultGroupAccessor,
    isGroup,
    processOptions,
} from '../../utils';
import { NativeSelect } from '../native-select';

import { type ComponentProps } from './types/component-types';

import styles from './index.module.css';
import mobileStyles from './mobile.module.css';

const itemToString = (option: OptionShape | null) => (option ? option.key : '');

const isItemDisabled = (option: OptionShape | null) => Boolean(option?.disabled);

const TRANSITION = {
    appear: true,
    timeout: 150,
    classNames: {
        appear: styles.enter,
        appearActive: styles.enterActive,
        enter: styles.enter,
        enterActive: styles.enterActive,
        exit: styles.exit,
        exitActive: styles.exitActive,
    },
};

export const BaseSelect = forwardRef<unknown, ComponentProps>(
    // TODO: 😭
    // eslint-disable-next-line complexity
    (props, ref) => {
        const {
            dataTestId,
            className,
            fieldClassName,
            optionGroupClassName,
            optionsListClassName,
            optionClassName,
            popperClassName,
            options,
            autocomplete = false,
            multiple = false,
            allowUnselect = false,
            disabled = false,
            closeOnSelect = !multiple,
            circularNavigation = false,
            nativeSelect = false,
            defaultOpen = false,
            open: openProp,
            popoverPosition = 'bottom-start',
            preventFlip = true,
            optionsListWidth = 'content',
            name,
            id,
            selected,
            size = 48,
            optionsSize = size,
            error,
            hint,
            block,
            label,
            labelView,
            placeholder,
            fieldProps = {},
            optionsListProps = {},
            optionProps = {},
            groupOptionProps = {},
            searchProps = {},
            showSearch = false,
            valueRenderer,
            onChange,
            onOpen,
            onFocus,
            onBlur,
            onScroll,
            onClear,
            clear,
            Arrow,
            Field = () => null,
            OptionsList = () => null,
            Optgroup = () => null,
            Option = () => null,
            Search = () => null,
            updatePopover,
            zIndexPopover,
            showEmptyOptionsList = false,
            visibleOptions,
            view,
            isBottomSheet = true,
            footer,
            swipeable,
            modalProps,
            popoverProps,
            modalFooterProps,
            modalHeaderProps,
            bottomSheetProps,
            Popover,
            ModalMobile,
            BottomSheet,
            limitDynamicOptionGroupSize,
            environment = isClient() ? window : undefined,
        } = normalizeTestId(props);
        const shouldSearchBlurRef = useRef(true);
        const fieldRef = useRef<HTMLInputElement>(null);
        const listRef = useRef<HTMLDivElement>(null);
        const initiatorRef = useRef<OptionShape | null>(null);
        const searchRef = useRef<HTMLInputElement>(null);
        const scrollableContainerRef = useRef<HTMLDivElement>(null);
        const onOpenRef = useRef(onOpen);
        const optionsListCtrlRef = useRef<OptionsListController>(null);
        const [searchState, setSearchState] = React.useState('');

        const [search, setSearch] =
            typeof searchProps?.value === 'string'
                ? [searchProps.value, searchProps.onChange]
                : [searchState, setSearchState];

        const accessor = searchProps.accessor || defaultAccessor;
        const filterFn = searchProps.filterFn || defaultFilterFn;
        const filterGroup = searchProps.filterGroup ?? false;
        const groupAccessor = searchProps.groupAccessor ?? defaultGroupAccessor;

        const { filteredOptions, flatOptions, selectedOptions } = useMemo(
            () =>
                processOptions(
                    options,
                    selected,
                    (option) => {
                        if (isGroup(option)) {
                            const groupAccessorValue = groupAccessor(option);

                            return (
                                typeof groupAccessorValue === 'string' &&
                                filterFn(groupAccessorValue, search)
                            );
                        }

                        return filterFn(accessor(option), search);
                    },
                    filterGroup,
                ),
            [options, selected, filterFn, accessor, search, filterGroup, groupAccessor],
        );

        const scrollIntoView = (node: HTMLElement) => {
            if (!node || view === 'mobile') return;
            const optionsListCtrl = optionsListCtrlRef.current;

            if (optionsListCtrl) {
                const dataIndex = node.getAttribute('data-index');

                if (dataIndex) {
                    optionsListCtrl.scrollToIndex(Number(dataIndex));
                }
            } else {
                requestAnimationFrame(() => {
                    const actions = compute(node, {
                        boundary: listRef.current,
                        block: 'nearest',
                        scrollMode: 'if-needed',
                    });

                    actions.forEach((action) => {
                        const { el, top } = action;

                        el.scrollTop = top;
                    });
                });
            }
        };

        const useMultipleSelectionProps: UseMultipleSelectionProps<OptionShape> = {
            itemToString,
            onSelectedItemsChange: (changes) => {
                if (onChange) {
                    const { selectedItems = [] } = changes;

                    onChange({
                        selectedMultiple: selectedItems,
                        selected: selectedItems.length ? selectedItems[0] : null,
                        initiator: initiatorRef.current,
                        name,
                    });

                    initiatorRef.current = null;
                }
            },
            stateReducer: (state, actionAndChanges) => {
                const { type, changes } = actionAndChanges;

                if (
                    type === useMultipleSelection.stateChangeTypes.DropdownKeyDownBackspace &&
                    (!allowUnselect ||
                        environment?.document.activeElement?.isSameNode(searchRef.current))
                ) {
                    return state;
                }

                return changes as UseMultipleSelectionState<OptionShape>;
            },
        };

        if (selected !== undefined) {
            useMultipleSelectionProps.selectedItems = selectedOptions;
        }

        onOpenRef.current = onOpen;

        const {
            selectedItems,
            addSelectedItem,
            setSelectedItems,
            removeSelectedItem,
            getDropdownProps,
        } = useMultipleSelection(useMultipleSelectionProps);

        const {
            isOpen: open,
            getMenuProps,
            getInputProps,
            getItemProps,
            getLabelProps,
            highlightedIndex,
            toggleMenu,
            openMenu,
            closeMenu,
            setHighlightedIndex,
        } = useCombobox<OptionShape>({
            id,
            isOpen: openProp,
            items: flatOptions,
            itemToString,
            isItemDisabled,
            defaultHighlightedIndex: selectedItems.length === 0 ? -1 : undefined,
            scrollIntoView,
            environment,
            onSelectedItemChange: (changes) => {
                const selectedItem = changes.selectedItem || initiatorRef.current;

                if (selectedItem && !selectedItem.disabled) {
                    const alreadySelected = selectedItems.includes(selectedItem);
                    const allowRemove = allowUnselect || (multiple && selectedItems.length > 1);

                    if (alreadySelected && allowRemove) {
                        removeSelectedItem(selectedItem);
                    }

                    if (!alreadySelected) {
                        if (multiple) {
                            addSelectedItem(selectedItem);
                        } else {
                            setSelectedItems([selectedItem]);
                        }
                    }
                }
            },
            onIsOpenChange: (changes) => {
                if (onOpenRef.current) {
                    /**
                     *  Вызываем обработчик асинхронно.
                     *
                     * Иначе при клике вне открытого селекта сначала сработает onOpen, который закроет селект,
                     * А затем сработает onClick кнопки открытия\закрытия с open=false и в итоге селект откроется снова.
                     */
                    setTimeout(() => {
                        onOpenRef.current?.({
                            open: changes.isOpen,
                            name,
                        });
                    }, 0);
                }

                if (showSearch) {
                    if (changes.isOpen && view === 'desktop') {
                        setTimeout(() => {
                            searchRef.current?.focus();
                        }, 0);
                    } else {
                        setSearch?.('');
                    }
                }
            },
            stateReducer: (state, actionAndChanges) => {
                const { type, changes } = actionAndChanges;

                switch (type) {
                    case useCombobox.stateChangeTypes.InputKeyDownArrowDown:
                        if (
                            !circularNavigation &&
                            state.highlightedIndex === flatOptions.length - 1
                        ) {
                            return { ...changes, highlightedIndex: state.highlightedIndex };
                        }

                        return changes;
                    case useCombobox.stateChangeTypes.InputKeyDownArrowUp:
                        if (!circularNavigation && state.highlightedIndex === 0) {
                            return { ...changes, highlightedIndex: state.highlightedIndex };
                        }

                        return changes;

                    case useCombobox.stateChangeTypes.InputKeyDownEnter:
                    case useCombobox.stateChangeTypes.ItemClick: {
                        const { selectedItem } = changes;

                        if (
                            type === useCombobox.stateChangeTypes.InputKeyDownEnter &&
                            state.highlightedIndex === -1
                        ) {
                            return state;
                        }

                        initiatorRef.current = selectedItem || null;

                        return {
                            ...changes,
                            selectedItem: state.selectedItem === selectedItem ? null : selectedItem,
                            isOpen: !closeOnSelect || (view === 'mobile' && multiple),
                            // при closeOnSelect === false - сохраняем подсвеченный индекс
                            highlightedIndex:
                                state.isOpen && !closeOnSelect
                                    ? state.highlightedIndex
                                    : changes.highlightedIndex,
                        };
                    }
                    default:
                        return changes;
                }
            },
        });

        useEffect(() => {
            /*
             * При изменении openProp, состояние внутри downshift в useEnhancedReducer не меняется, поэтому меняем его таким способом
             * Скорее всего это исправят в будущих версиях downshift
             */
            if (openProp !== undefined) {
                if (openProp) {
                    openMenu();
                } else {
                    closeMenu();
                }
            }
        }, [openProp, openMenu, closeMenu]);

        const inputProps = getInputProps(getDropdownProps({ ref: mergeRefs([ref, fieldRef]) }));
        const { ref: menuRef, ...menuProps } = getMenuProps(
            { ref: listRef },
            { suppressRefError: true },
        );

        const handleEntered = (node: HTMLElement, isAppearing: boolean) => {
            if (showSearch) {
                programmaticFocus(searchRef.current);
            }

            if (isBottomSheet) {
                bottomSheetProps?.transitionProps?.onEntered?.(node, isAppearing);
            } else {
                modalProps?.transitionProps?.onEntered?.(node, isAppearing);
            }
        };

        const handleFieldFocus = (event: FocusEvent<HTMLDivElement | HTMLInputElement>) => {
            if (onFocus) onFocus(event);

            if (autocomplete && !open) {
                openMenu();
            }
        };

        const handleFieldBlur = (event: FocusEvent<HTMLDivElement | HTMLInputElement>) => {
            if (view === 'desktop') {
                const isNextFocusInsideField = fieldRef.current?.contains(
                    (event.relatedTarget || document.activeElement) as HTMLElement,
                );

                const isNextFocusInsideList = listRef.current?.contains(
                    (event.relatedTarget || document.activeElement) as HTMLElement,
                );

                if (!isNextFocusInsideField && !isNextFocusInsideList) {
                    if (onBlur) onBlur(event);

                    inputProps.onBlur?.(event);
                }
            }

            if (view === 'mobile' && !open && onBlur) onBlur(event);
        };

        const handleFieldKeyDown = (event: KeyboardEvent<HTMLDivElement | HTMLInputElement>) => {
            inputProps.onKeyDown?.(event);

            // https://caniuse.com/?search=KeyboardEvent.key
            const isKeyUnsupported = event.key === 'Unidentified';

            if (
                autocomplete &&
                !open &&
                (isKeyUnsupported || event.key.length === 1 || event.key === 'Backspace')
            ) {
                // Для автокомплита - открываем меню при начале ввода
                openMenu();
            }

            if (
                [' ', 'Enter'].includes(event.key) &&
                !autocomplete &&
                !nativeSelect &&
                (event.target as HTMLElement).tagName !== 'INPUT' &&
                (event.target as HTMLElement).tagName !== 'BUTTON' &&
                (event.target as HTMLElement).tagName !== 'TEXTAREA'
            ) {
                // Открываем\закрываем меню по нажатию enter или пробела
                event.preventDefault();
                if (!open || highlightedIndex === -1) toggleMenu();
            }
        };

        const handleFieldClick = (event: MouseEvent) => {
            if (!autocomplete || (event.target as HTMLElement).tagName !== 'INPUT') {
                toggleMenu();
            } else {
                openMenu();
            }
        };

        const handleNativeSelectChange = useCallback(
            (event: React.ChangeEvent<HTMLSelectElement>) => {
                setSelectedItems(
                    // eslint-disable-next-line
                    [...(event.target.options as any)].reduce(
                        (acc, option, index) =>
                            option.selected ? acc.concat(flatOptions[index]) : acc,
                        [],
                    ),
                );
            },
            [flatOptions, setSelectedItems],
        );

        const sharedOptionProps = optionProps as Partial<OptionProps>;
        const optionTestId =
            sharedOptionProps?.dataTestId ??
            getDirectTestId(sharedOptionProps) ??
            getDataTestId(dataTestId, 'option');

        const getOptionProps = (option: OptionShape, index: number): OptionProps => ({
            ...sharedOptionProps,
            mobile: view === 'mobile',
            className: cn(optionClassName, {
                [styles.option]: view === 'desktop',
                [mobileStyles.option]: view === 'mobile',
            }),
            innerProps: getItemProps({
                index,
                item: option,
                onMouseDown: (event: MouseEvent) => event.preventDefault(),
                onClick: () => {
                    if (view === 'mobile' || !showSearch || multiple) return;
                    shouldSearchBlurRef.current = false;
                    searchRef.current?.blur();
                    shouldSearchBlurRef.current = true;
                    fieldRef.current?.focus();
                },
                'data-index': index,
            }),
            multiple,
            index,
            option,
            size: optionsSize,
            disabled: option.disabled,
            highlighted: index === highlightedIndex,
            selected: selectedItems.some(({ key }) => key === option.key),
            dataTestId: normalizeTestId(option).dataTestId ?? optionTestId,
            optionsListWidth,
        });

        useEffect(() => {
            if (defaultOpen) openMenu();
        }, [defaultOpen, openMenu]);

        useEffect(() => {
            if (openProp) {
                openMenu();
            }
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, []);

        const renderValue = () =>
            selectedItems.map((option) => (
                <input type='hidden' name={name} value={option.key} key={option.key} />
            ));

        const renderNativeSelect = () => {
            const value = multiple
                ? selectedItems.map((option) => option.key)
                : selectedItems[0]?.key;

            return (
                <NativeSelect
                    {...(menuProps as AnyObject)}
                    className={styles.nativeSelect}
                    disabled={disabled}
                    multiple={multiple}
                    name={name}
                    value={value}
                    onChange={handleNativeSelectChange}
                    options={filteredOptions}
                />
            );
        };

        const handleFieldClear = (event: MouseEvent<HTMLButtonElement>) => {
            setSelectedItems([]);
            onClear?.(event);
        };

        const renderSearch = () => {
            if (!showSearch) return null;

            const handleClear: SearchProps['onClear'] = (event) => {
                setSearch?.('');
                searchProps?.componentProps?.onClear?.(event);
            };

            const handleChange: SearchProps['onChange'] = (event, payload) => {
                setSearch?.(payload.value);
                searchProps?.componentProps?.onChange?.(event, payload);
            };

            const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
                if (!shouldSearchBlurRef.current) return;
                searchProps.componentProps?.onBlur?.(event);
                handleFieldBlur(event);
            };

            return (
                <Search
                    {...searchProps?.componentProps}
                    onBlur={handleBlur}
                    value={search}
                    onChange={handleChange}
                    dataTestId={getDataTestId(dataTestId, 'search')}
                    onClear={handleClear}
                    className={cn(
                        searchProps?.componentProps?.className,
                        {
                            [styles.search]: view === 'desktop',
                            [mobileStyles.search]: view === 'mobile',
                        },
                        styles[`size-${size}`],
                    )}
                    ref={mergeRefs([searchRef, searchProps?.componentProps?.ref || null])}
                    client={view}
                />
            );
        };

        const { header, emptyPlaceholder } = optionsListProps as OptionsListProps;

        const renderOptionsListHeader = () => {
            if (header || (view === 'desktop' && showSearch)) {
                return (
                    <React.Fragment>
                        {header}
                        {view === 'desktop' && renderSearch()}
                    </React.Fragment>
                );
            }

            return null;
        };

        const renderEmptyPlaceholder = () => {
            if (emptyPlaceholder) {
                return emptyPlaceholder;
            }

            if (showSearch) {
                return <div className={styles.emptySearchPlaceholder}>Ничего не нашлось</div>;
            }

            return undefined;
        };

        const renderOptionsList = () => {
            if (flatOptions.length === 0 && !showEmptyOptionsList && !showSearch) return null;

            const listProps = optionsListProps as OptionsListProps & RefAttributes<HTMLDivElement>;

            return (
                <div
                    {...menuProps}
                    ref={view === 'desktop' ? menuRef : undefined}
                    className={cn(
                        optionsListClassName,
                        view === 'mobile' && mobileStyles.optionsListWrapper,
                        view === 'desktop' && styles.optionsListWrapper,
                        {
                            [styles.matchContent]:
                                view === 'desktop' && optionsListWidth === 'content',
                        },
                    )}
                >
                    <OptionsList
                        {...listProps}
                        ctrlRef={optionsListCtrlRef}
                        ref={view === 'desktop' ? listProps.ref : scrollableContainerRef}
                        setHighlightedIndex={view === 'desktop' ? setHighlightedIndex : undefined}
                        className={cn(
                            {
                                [mobileStyles.optionsList]: view === 'mobile',
                            },
                            listProps.className,
                        )}
                        scrollbarClassName={cn(
                            {
                                [styles.scrollbar]: view === 'desktop',
                                [mobileStyles.scrollbar]: view === 'mobile',
                            },
                            listProps.scrollbarClassName,
                        )}
                        scrollableNodeClassName={cn({ [styles.scrollable]: view === 'desktop' })}
                        contentNodeClassName={cn({ [styles.content]: view === 'desktop' })}
                        listNodeClassName={cn({ [styles.list]: view === 'desktop' })}
                        optionsListWidth={optionsListWidth}
                        flatOptions={flatOptions}
                        highlightedIndex={highlightedIndex}
                        open={open}
                        size={size}
                        options={filteredOptions}
                        Optgroup={Optgroup}
                        Option={Option}
                        selectedItems={selectedItems}
                        setSelectedItems={setSelectedItems}
                        toggleMenu={toggleMenu}
                        groupOptionProps={groupOptionProps}
                        getOptionProps={getOptionProps}
                        visibleOptions={view === 'desktop' ? visibleOptions : 0}
                        dataTestId={
                            listProps.dataTestId ??
                            getDirectTestId(listProps) ??
                            getDataTestId(dataTestId, 'options-list')
                        }
                        header={renderOptionsListHeader()}
                        optionGroupClassName={cn(optionGroupClassName, {
                            [mobileStyles.optionGroup]: view === 'mobile',
                        })}
                        emptyPlaceholder={renderEmptyPlaceholder()}
                        onScroll={onScroll}
                        search={search}
                        multiple={multiple}
                        limitDynamicOptionGroupSize={limitDynamicOptionGroupSize}
                        client={view}
                    />
                    {view === 'desktop' && <div className={styles.optionsListBorder} />}
                </div>
            );
        };

        const renderInPopover = () => {
            if (!nativeSelect && Popover) {
                return (
                    <Popover
                        {...popoverProps}
                        open={open}
                        withTransition={true}
                        transition={TRANSITION}
                        anchorElement={fieldRef.current as HTMLElement}
                        position={popoverPosition}
                        preventFlip={preventFlip}
                        popperClassName={cn(styles.popoverInner, popperClassName)}
                        update={updatePopover}
                        zIndex={zIndexPopover}
                        useAnchorWidth={true}
                        widthProp={optionsListWidth === 'field' ? 'width' : 'minWidth'}
                    >
                        {renderOptionsList()}
                    </Popover>
                );
            }

            return null;
        };

        const renderInBottomSheet = () => {
            if (!nativeSelect && BottomSheet) {
                const bottomAddons = bottomSheetProps?.bottomAddons;

                return (
                    <BottomSheet
                        dataTestId={getDataTestId(dataTestId, 'bottom-sheet')}
                        open={open}
                        className={mobileStyles.sheet}
                        contentClassName={mobileStyles.sheetContent}
                        containerClassName={mobileStyles.sheetContainer}
                        title={label || placeholder}
                        actionButton={footer ?? (multiple ? null : undefined)}
                        stickyHeader={true}
                        hasCloser={true}
                        swipeable={swipeable}
                        initialHeight={showSearch ? 'full' : 'default'}
                        {...bottomSheetProps}
                        sheetContainerRef={menuRef}
                        scrollableContainerRef={scrollableContainerRef}
                        onClose={() => {
                            closeMenu();
                            bottomSheetProps?.onClose?.();
                        }}
                        transitionProps={{
                            ...bottomSheetProps?.transitionProps,
                            onEntered: handleEntered,
                        }}
                        bottomAddons={
                            <React.Fragment>
                                {renderSearch()}
                                {typeof bottomAddons === 'function'
                                    ? bottomAddons(flatOptions)
                                    : bottomAddons}
                            </React.Fragment>
                        }
                        containerProps={{
                            ...bottomSheetProps?.containerProps,
                            onScroll,
                        }}
                    >
                        {renderOptionsList()}
                    </BottomSheet>
                );
            }

            return null;
        };

        const renderInModalMobile = () => {
            if (!nativeSelect && ModalMobile) {
                const bottomAddons = modalHeaderProps?.bottomAddons;

                return (
                    <ModalMobile
                        dataTestId={getDataTestId(dataTestId, 'modal')}
                        open={open}
                        hasCloser={true}
                        {...modalProps}
                        componentRef={menuRef}
                        onClose={(...args) => {
                            closeMenu();
                            modalProps?.onClose?.(...args);
                        }}
                        contentClassName={cn(
                            mobileStyles.sheetContent,
                            modalProps?.contentClassName,
                        )}
                        ref={mergeRefs([
                            scrollableContainerRef,
                            modalProps?.ref as React.Ref<HTMLDivElement>,
                        ])}
                        wrapperProps={{
                            ...modalProps?.wrapperProps,
                            onScroll,
                        }}
                        transitionProps={{
                            ...modalProps?.transitionProps,
                            onEntered: handleEntered,
                        }}
                    >
                        <ModalMobile.Header
                            hasCloser={true}
                            sticky={true}
                            {...modalHeaderProps}
                            title={undefined}
                            bottomAddons={
                                <React.Fragment>
                                    {renderSearch()}
                                    {typeof bottomAddons === 'function'
                                        ? bottomAddons(flatOptions)
                                        : bottomAddons}
                                </React.Fragment>
                            }
                        >
                            {modalHeaderProps?.title || label || placeholder}
                        </ModalMobile.Header>

                        <ModalMobile.Content flex={true} className={mobileStyles.modalContent}>
                            {renderOptionsList()}
                        </ModalMobile.Content>

                        {modalFooterProps?.children && <ModalMobile.Footer {...modalFooterProps} />}
                    </ModalMobile>
                );
            }

            return null;
        };

        return (
            <div
                {...(disabled && { 'aria-disabled': true })}
                aria-expanded={inputProps['aria-expanded']}
                aria-haspopup='listbox'
                role={inputProps.role}
                className={cn(styles.component, { [styles.block]: block }, className)}
                onKeyDown={disabled ? undefined : handleFieldKeyDown}
                tabIndex={-1}
                data-test-id={getDataTestId(dataTestId)}
            >
                {nativeSelect && renderNativeSelect()}

                <Field
                    selectedMultiple={selectedItems}
                    selected={selectedItems[0]}
                    setSelectedItems={setSelectedItems}
                    toggleMenu={toggleMenu}
                    multiple={multiple}
                    open={open}
                    disabled={disabled}
                    size={size}
                    placeholder={placeholder}
                    label={label && <span {...getLabelProps()}>{label}</span>}
                    labelView={labelView}
                    Arrow={Arrow && <Arrow open={open} size={size} disabled={disabled} />}
                    error={error}
                    hint={hint}
                    valueRenderer={valueRenderer}
                    className={fieldClassName}
                    clear={clear}
                    onClear={handleFieldClear}
                    innerProps={{
                        onBlur: handleFieldBlur,
                        onFocus: disabled ? undefined : handleFieldFocus,
                        onClick: disabled ? undefined : handleFieldClick,
                        tabIndex: disabled ? undefined : nativeSelect ? -1 : 0,
                        ref: inputProps.ref,
                        id: inputProps.id,
                        'aria-label': (optionProps as AriaAttributes)['aria-label'],
                        'aria-labelledby': inputProps['aria-labelledby'],
                        'aria-controls': inputProps['aria-controls'],
                        'aria-autocomplete': autocomplete
                            ? inputProps['aria-autocomplete']
                            : undefined,
                    }}
                    dataTestId={getDataTestId(dataTestId, 'field')}
                    {...(fieldProps as AnyObject)}
                />

                {name && !nativeSelect && renderValue()}

                {view === 'desktop' && renderInPopover()}
                {view === 'mobile' &&
                    (isBottomSheet ? renderInBottomSheet() : renderInModalMobile())}
            </div>
        );
    },
);
