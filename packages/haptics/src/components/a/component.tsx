import React, {
    type ComponentProps,
    type ComponentRef,
    type ElementType,
    forwardRef,
    type MouseEventHandler,
    useRef,
} from 'react';
import mergeRefs from 'react-merge-refs';
import cn from 'classnames';
import { useWebHaptics } from 'web-haptics/react';

import { HapticFallback } from '@alfalab/core-components-haptics/components/haptic-fallback';
import { type HapticProps } from '@alfalab/core-components-haptics/types';
import {
    type ComposedPolymorphicProps,
    passCustomProps,
    type PolymorphicComponentProps,
} from '@alfalab/core-components-polymorphic';
import { isIOS } from '@alfalab/core-components-shared';

import styles from './index.module.css';

export interface PolymorphicAProps
    extends ComponentProps<'a'>,
        PolymorphicComponentProps<
            ElementType<ComposedPolymorphicProps<ComponentProps<'a'>>, 'a'>,
            ComposedPolymorphicProps<{ haptics?: HapticProps }>
        > {}

export const PolymorphicA = forwardRef<ComponentRef<'a'>, PolymorphicAProps>(
    (
        {
            className,
            onClick,
            children,
            as: Component = 'a',
            customProps: { customProps, haptics } = {},
            ...restProps
        },
        ref,
    ) => {
        const anchorRef = useRef<HTMLAnchorElement>(null);
        const { trigger } = useWebHaptics();

        const handleClick: MouseEventHandler<HTMLAnchorElement> = (event) => {
            onClick?.(event);

            if (event.defaultPrevented || haptics?.disabled || isIOS()) {
                return;
            }

            trigger(haptics?.pattern);
        };
        const handleLabelClick: MouseEventHandler<HTMLLabelElement> = (event) => {
            event.stopPropagation();
        };
        const handleInputClick: MouseEventHandler<HTMLInputElement> = (event) => {
            event.stopPropagation();
            anchorRef.current?.focus({ preventScroll: true });
            anchorRef.current?.dispatchEvent(
                new MouseEvent('click', { bubbles: true, cancelable: true }),
            );
        };

        return (
            <Component
                {...restProps}
                {...passCustomProps(customProps)}
                ref={mergeRefs([ref, anchorRef])}
                className={cn(className, styles.component)}
                onClick={handleClick}
            >
                {children}
                <HapticFallback
                    disabled={haptics?.disabled}
                    onLabelClick={handleLabelClick}
                    onInputClick={handleInputClick}
                />
            </Component>
        );
    },
);
