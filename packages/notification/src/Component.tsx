import React, {
    forwardRef,
    Fragment,
    type MouseEvent,
    type RefObject,
    useCallback,
    useEffect,
    useRef,
    useState,
} from 'react';
import mergeRefs from 'react-merge-refs';
import { useSwipeable } from 'react-swipeable';
import cn from 'classnames';
import elementClosest from 'element-closest';

import { Portal } from '@alfalab/core-components-portal';
import { Stack } from '@alfalab/core-components-stack';
import { stackingOrder } from '@alfalab/core-components-stack-context';
import {
    ToastPlateDesktop,
    type ToastPlateDesktopProps,
} from '@alfalab/core-components-toast-plate/desktop';

import { useClickOutside } from './utils';

import styles from './index.module.css';

export type NotificationProps = ToastPlateDesktopProps & {
    /**
     * Управление видимостью компонента
     */
    visible?: boolean;

    /**
     * Отступ от верхнего края
     */
    offset?: number;

    /**
     * Время до закрытия компонента
     */
    autoCloseDelay?: number | null;

    /**
     * Использовать портал
     */
    usePortal?: boolean;

    /**
     * z-index компонента
     */
    zIndex?: number;

    /**
     * Позиционирование компонента от верхнего или нижнего края экрана
     */
    position?: 'top' | 'bottom';

    /**
     * Обработчик события истечения времени до закрытия компонента
     */
    onCloseTimeout?: () => void;

    /**
     * Обработчик события наведения курсора на компонент
     */
    onMouseEnter?: (event?: MouseEvent<HTMLDivElement>) => void;

    /**
     * Обработчик события снятия курсора с компонента
     */
    onMouseLeave?: (event?: MouseEvent<HTMLDivElement>) => void;

    /**
     * Обработчик клика вне компонента
     */
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onClickOutside?: (event?: MouseEvent<any>) => void;

    /**
     * Ссылка на контейнер компонента, к которому применяется анимация
     */
    containerRef?: RefObject<HTMLDivElement>;
};

const notificationClassNameSelector = `.${styles.notificationComponent}`;

export const Notification = forwardRef<HTMLDivElement, NotificationProps>(
    (
        {
            className,
            actionSectionClassName,
            children,
            visible,
            offset = 108,
            hasCloser: legacyHasCloser,
            autoCloseDelay = 5000,
            usePortal = true,
            zIndex = stackingOrder.TOAST,
            style,
            position = 'top',
            onClose,
            onCloseTimeout,
            onMouseEnter,
            onMouseLeave,
            onClickOutside,
            containerRef,
            closerProps = { hasCloser: true },
            ...restProps
        },
        ref,
    ) => {
        const notificationRef = useRef<HTMLDivElement>(null);
        const autoCloseTimeoutRef = useRef(0);
        const closeTimeoutRef = useRef(0);

        const [isClosing, setIsClosing] = useState(false);

        // eslint-disable-next-line @typescript-eslint/naming-convention
        const { hasCloser: _hasCloser, ...restCloserParams } = closerProps;
        const hasCloser = legacyHasCloser ?? _hasCloser;

        const startAutoCloseTimer = useCallback(() => {
            if (autoCloseDelay !== null) {
                autoCloseTimeoutRef.current = window.setTimeout(() => {
                    if (onCloseTimeout) {
                        onCloseTimeout();
                    }
                }, autoCloseDelay);
            }
        }, [autoCloseDelay, onCloseTimeout]);

        const stopAutoCloseTimer = useCallback(() => {
            clearTimeout(autoCloseTimeoutRef.current);
        }, []);

        useEffect(
            () => () => {
                clearTimeout(closeTimeoutRef.current);
            },
            [],
        );

        useEffect(() => {
            elementClosest(window);
        }, []);

        useEffect(() => {
            if (visible) {
                startAutoCloseTimer();
            }

            return () => {
                stopAutoCloseTimer();
            };
        }, [startAutoCloseTimer, stopAutoCloseTimer, visible]);

        const handleMouseEnter = useCallback(
            (event: React.MouseEvent<HTMLDivElement>) => {
                stopAutoCloseTimer();

                if (onMouseEnter) {
                    onMouseEnter(event);
                }
            },
            [onMouseEnter, stopAutoCloseTimer],
        );

        const handleMouseLeave = useCallback(
            (event: React.MouseEvent<HTMLDivElement>) => {
                stopAutoCloseTimer();
                startAutoCloseTimer();

                if (onMouseLeave) {
                    onMouseLeave(event);
                }
            },
            [onMouseLeave, startAutoCloseTimer, stopAutoCloseTimer],
        );

        const handleOutsideClick = useCallback(
            (event: React.MouseEvent | React.TouchEvent) => {
                const isTargetNotification = !!(event.target as Element).closest(
                    notificationClassNameSelector,
                );

                /*
                 * проверка isTargetNotification нужна для предотвращения срабатывания handleOutsideClick
                 * при клике на другие нотификации, если их несколько на странице
                 */
                if (onClickOutside && visible && !isTargetNotification) {
                    onClickOutside(event as React.MouseEvent);
                }
            },
            [onClickOutside, visible],
        );

        useClickOutside(notificationRef, handleOutsideClick);

        const swipeableHandlers = useSwipeable({
            onSwiped: ({ dir }) => {
                if (onClose && ['Left', 'Right', 'Up'].includes(dir)) {
                    setIsClosing(true);

                    closeTimeoutRef.current = window.setTimeout(() => {
                        setIsClosing(false);
                        onClose();
                    }, 100);
                }
            },
            delta: 100,
        });

        const Wrapper = usePortal ? Portal : Fragment;

        return (
            <Stack value={zIndex}>
                {(computedZIndex) => (
                    <Wrapper>
                        <div {...swipeableHandlers} ref={containerRef}>
                            <ToastPlateDesktop
                                className={cn(
                                    styles.notificationComponent,
                                    {
                                        [styles.bottom]: position === 'bottom',
                                        [styles.isVisible]: visible,
                                        [styles.isClosing]: isClosing,
                                        [styles.hasCloser]: hasCloser,
                                    },
                                    className,
                                )}
                                contentClassName={styles.toastContent}
                                actionSectionClassName={cn(
                                    actionSectionClassName,
                                    styles.actionSection,
                                )}
                                style={{
                                    [position]: offset,
                                    zIndex: computedZIndex,
                                    ...style,
                                }}
                                onMouseEnter={handleMouseEnter}
                                onMouseLeave={handleMouseLeave}
                                ref={mergeRefs([ref, notificationRef])}
                                role={visible ? 'alert' : undefined}
                                onClose={onClose}
                                closerProps={{
                                    divider: false,
                                    view: 'secondary',
                                    hasCloser,
                                    ...restCloserParams,
                                }}
                                {...restProps}
                            >
                                {children}
                            </ToastPlateDesktop>
                        </div>
                    </Wrapper>
                )}
            </Stack>
        );
    },
);

Notification.displayName = 'Notification';
