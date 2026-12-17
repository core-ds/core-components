import React, {
    type CSSProperties,
    forwardRef,
    type MutableRefObject,
    type ReactNode,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react';
import mergeRefs from 'react-merge-refs';
import { usePopper } from 'react-popper';
import { CSSTransition } from 'react-transition-group';
import { type CSSTransitionProps } from 'react-transition-group/CSSTransition';
import { ResizeObserver as ResizeObserverPolyfill } from '@juggle/resize-observer';
import {
    type BasePlacement,
    type Modifier,
    type Obj,
    type VariationPlacement,
} from '@popperjs/core';
import cn from 'classnames';
import maxSize from 'popper-max-size-modifier';

import { Portal } from '@alfalab/core-components-portal';
import { isFn, noop } from '@alfalab/core-components-shared';
import { Stack } from '@alfalab/core-components-stack';
import { stackingOrder } from '@alfalab/core-components-stack-context';
import { useLayoutEffect_SAFE_FOR_SSR } from '@alfalab/hooks';

import styles from './index.module.css';

type RefElement = HTMLElement | null;

type ModifierOptions<T> = T extends Modifier<unknown, infer V> ? V : never;

export type Position = BasePlacement | VariationPlacement;

type PopperModifier = {
    name: string;
    options: Obj;
};

export type PopoverProps = {
    /**
     * Управление состоянием поповера (открыт/закрыт)
     */
    open: boolean;

    /**
     * Элемент, относительного которого появляется поповер
     */
    anchorElement: RefElement;

    /**
     * Использовать ширину родительского элемента
     */
    useAnchorWidth?: boolean;

    /**
     * Позиционирование поповера
     */
    position?: Position;

    /**
     * Запрещает поповеру менять свою позицию.
     * Например, если места снизу недостаточно, то он все равно будет показан снизу
     */
    preventFlip?: boolean;

    /**
     * Запрещает поповеру менять свою позицию, если он не влезает в видимую область.
     */
    preventOverflow?: boolean;

    /**
     * Позволяет поповеру подствраивать свою высоту под границы экрана/элемента, если из-за величины контента он выходит за рамки области экрана/элемента
     */
    availableHeight?: boolean | (() => Element | null | undefined);

    /**
     * Если `true`, будет отрисована стрелочка
     */
    withArrow?: boolean;

    /**
     * Смещение поповера.
     * Если позиционирование top, bottom, то [x, y].
     * Если позиционирование left, right то [y, x].
     */
    offset?: [number, number];

    /**
     * Дополнительный класс для поповера
     */
    popperClassName?: string;

    /**
     * Дополнительный класс для стрелочки
     */
    arrowClassName?: string;

    /**
     * Функция, возвращающая контейнер, в который будет рендериться поповер
     */
    getPortalContainer?: () => HTMLElement;

    /**
     * CSSTransitionProps, прокидываются в компонент CSSTransitionProps.
     */
    transition?: CSSTransitionProps;

    /**
     * Выставляет кастомное свойство transition-duration
     */
    transitionDuration?: CSSProperties['transitionDuration'];

    /**
     * Рендерит компонент, обернутый в Transition
     */
    withTransition?: boolean;

    /**
     * Идентификатор для систем автоматизированного тестирования
     */
    dataTestId?: string;

    /**
     * Хранит функцию, с помощью которой можно обновить положение компонента
     */
    update?: MutableRefObject<(() => void) | undefined>;

    /**
     * Дополнительный класс
     */
    className?: string;

    /**
     * z-index компонента
     */
    zIndex?: number;

    /**
     * Если поповер не помещается в переданной позиции (position), он попробует открыться в другой позиции,
     * по очереди для каждой позиции из этого списка.
     * Если не передавать, то поповер открывается в противоположном направлении от переданного position.
     */
    fallbackPlacements?: Position[];

    /**
     * Контент
     */
    children?: ReactNode;

    /**
     * Класс для скролл контейнера
     */
    scrollableContentClassName?: string;

    /**
     * Минимальное расстояние стрелки до края поповера
     *
     * @default 24
     */
    arrowToEdgeMinDistance?: number;

    /**
     * Свойство по которому устанавливается ширина от родительского элемента
     * @default width
     */
    widthProp?: 'width' | 'minWidth';
};

const DEFAULT_TRANSITION: PopoverProps['transition'] = {
    timeout: 150,
};

const CSS_TRANSITION_CLASS_NAMES = {
    enter: styles.enter,
    enterActive: styles.enterActive,
    exit: styles.exit,
    exitActive: styles.exitActive,
};

const DEFAULT_OFFSET: PopoverProps['offset'] = [0, 0];

function createGetArrowPadding(minDistanceToEdge: number) {
    return function getArrowPadding({
        placement,
    }: {
        popper: { height: number; width: number };
        reference: { height: number; width: number };
        placement: Position;
    }) {
        if (placement === 'right-end' || placement === 'left-end') {
            return { top: minDistanceToEdge, right: 0, bottom: 0, left: 0 };
        }

        if (placement === 'top-start' || placement === 'bottom-start') {
            return { top: 0, right: minDistanceToEdge, bottom: 0, left: 0 };
        }

        if (placement === 'right-start' || placement === 'left-start') {
            return { top: 0, right: 0, bottom: minDistanceToEdge, left: 0 };
        }

        if (placement === 'top-end' || placement === 'bottom-end') {
            return { top: 0, right: 0, bottom: 0, left: minDistanceToEdge };
        }

        return 0;
    };
}

function createGetOffset([skidding, distance]: [number, number], minDistanceToEdge: number) {
    return function getOffset({
        placement,
        reference,
    }: {
        reference: { height: number; width: number };
        placement: Position;
    }) {
        // top-start => [top, start]
        const [basePlacement, variation] = placement.split('-');

        if (!variation) {
            return [skidding, distance];
        }

        const referenceSize = ['top', 'bottom'].includes(basePlacement)
            ? reference.width
            : reference.height;
        const shift = Math.max(minDistanceToEdge - referenceSize / 2, 0);

        return [variation === 'start' ? skidding - shift : skidding + shift, distance];
    };
}

export const Popover = forwardRef<HTMLDivElement, PopoverProps>(
    (
        {
            children,
            getPortalContainer,
            transition = DEFAULT_TRANSITION,
            anchorElement,
            useAnchorWidth,
            offset = DEFAULT_OFFSET,
            withArrow = false,
            withTransition = true,
            position = 'left',
            preventFlip,
            popperClassName,
            arrowClassName,
            className,
            open,
            dataTestId,
            update,
            transitionDuration = `${transition.timeout}ms`,
            zIndex = stackingOrder.POPOVER,
            fallbackPlacements,
            preventOverflow = true,
            availableHeight = false,
            scrollableContentClassName,
            arrowToEdgeMinDistance = 24,
            widthProp = 'width',
        },
        ref,
    ) => {
        const [popperElement, setPopperElement] = useState<RefElement>(null);
        const [arrowElement, setArrowElement] = useState<RefElement>(null);
        const [maxSizeOptions, setMaxSizeOptions] = useState<
            Partial<ModifierOptions<typeof maxSize>>
        >(() => ({}));

        const updatePopperRef = useRef<() => void>();

        const popperRef = useRef<HTMLDivElement>(null);
        const innerRef = useRef<HTMLDivElement>(null);

        const popperModifiers = useMemo(() => {
            const modifiers: PopperModifier[] = [
                {
                    name: 'offset',
                    options: {
                        offset: withArrow
                            ? createGetOffset(offset, arrowToEdgeMinDistance)
                            : offset,
                    },
                },
            ];

            if (withArrow) {
                modifiers.push({
                    name: 'arrow',
                    options: {
                        element: arrowElement,
                        padding: createGetArrowPadding(arrowToEdgeMinDistance),
                    },
                });
            }

            if (preventFlip) {
                modifiers.push({ name: 'flip', options: { fallbackPlacements: [] } });
            }

            if (fallbackPlacements) {
                modifiers.push({ name: 'flip', options: { fallbackPlacements } });
            }

            if (preventOverflow) {
                modifiers.push({ name: 'preventOverflow', options: { mainAxis: false } });
            }

            if (isFn(availableHeight) || availableHeight) {
                modifiers.push({ ...maxSize, options: maxSizeOptions });
            }

            return modifiers;
        }, [
            offset,
            withArrow,
            preventFlip,
            fallbackPlacements,
            preventOverflow,
            availableHeight,
            arrowElement,
            arrowToEdgeMinDistance,
            maxSizeOptions,
        ]);

        const {
            styles: popperStyles,
            attributes,
            update: updatePopper,
            state,
        } = usePopper(anchorElement, popperElement, {
            placement: position,
            modifiers: popperModifiers,
        });

        if (updatePopper) {
            updatePopperRef.current = updatePopper;
        }

        // eslint-disable-next-line react-hooks/exhaustive-deps
        useLayoutEffect_SAFE_FOR_SSR(() => {
            const nextBoundry = isFn(availableHeight)
                ? (availableHeight() ?? undefined)
                : undefined;

            if (!(maxSizeOptions.boundary === nextBoundry)) {
                setMaxSizeOptions({ boundary: nextBoundry });
            }
        });

        useEffect(() => {
            if (updatePopper) {
                updatePopper();
            }
        }, [updatePopper, arrowElement, children]);

        useEffect(() => {
            if (update && updatePopper) {
                // eslint-disable-next-line no-param-reassign
                update.current = updatePopper;
            }
        });

        useEffect(() => {
            if (useAnchorWidth) {
                const updatePopoverWidth = () => updatePopperRef.current?.();
                const ResizeObserver = window.ResizeObserver || ResizeObserverPolyfill;
                const observer = new ResizeObserver(updatePopoverWidth);

                if (anchorElement) {
                    observer.observe(anchorElement);
                }

                return () => {
                    observer.disconnect();
                };
            }

            return noop;
        }, [anchorElement, useAnchorWidth]);

        const renderContent = (computedZIndex: number) => (
            <div
                ref={mergeRefs([ref, popperRef, setPopperElement])}
                style={{
                    zIndex: computedZIndex,
                    [widthProp]: useAnchorWidth ? anchorElement?.offsetWidth : undefined,
                    ...popperStyles.popper,
                    ...(popperStyles.popper?.transform ? null : { visibility: 'hidden' }),
                }}
                data-test-id={dataTestId}
                className={cn(styles.component, className)}
                {...attributes.popper}
            >
                <div className={cn(styles.inner, popperClassName)} ref={innerRef}>
                    <div
                        className={cn(scrollableContentClassName, {
                            [styles.scrollableContent]: isFn(availableHeight) || availableHeight,
                        })}
                        style={{
                            maxHeight:
                                isFn(availableHeight) || availableHeight
                                    ? state?.modifiersData.maxSize?.height
                                    : undefined,
                        }}
                    >
                        {children}
                    </div>

                    {withArrow && (
                        <div
                            ref={mergeRefs([setArrowElement])}
                            style={popperStyles.arrow}
                            className={cn(styles.arrow, arrowClassName)}
                        />
                    )}
                </div>
            </div>
        );

        return (
            <Stack value={zIndex}>
                {(computedZIndex) => (
                    <Portal getPortalContainer={getPortalContainer}>
                        {withTransition ? (
                            <CSSTransition
                                unmountOnExit={true}
                                classNames={CSS_TRANSITION_CLASS_NAMES}
                                nodeRef={popperRef}
                                {...transition}
                                in={open}
                                onEntering={(node: HTMLElement, isAppearing: boolean) => {
                                    // Меняем transition-duration только в случае, если передано значение отличное от дефолтного.
                                    if (
                                        innerRef.current &&
                                        transitionDuration !== `${DEFAULT_TRANSITION.timeout}ms`
                                    ) {
                                        innerRef.current.style.setProperty(
                                            'transition-duration',
                                            transitionDuration,
                                        );
                                    }
                                    transition?.onEntering?.(node, isAppearing);
                                }}
                            >
                                {renderContent(computedZIndex)}
                            </CSSTransition>
                        ) : (
                            open && renderContent(computedZIndex)
                        )}
                    </Portal>
                )}
            </Stack>
        );
    },
);

Popover.displayName = 'Popover';
