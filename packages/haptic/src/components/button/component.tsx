import React, {
    type ComponentProps,
    type ComponentRef,
    type ElementType,
    forwardRef,
    type MouseEventHandler,
} from 'react';
import cn from 'classnames';

import { HapticFallback } from '@alfalab/core-components-haptic/components/haptic-fallback';
import { type HapticProps } from '@alfalab/core-components-haptic/types';
import {
    type ComposedPolymorphicProps,
    passCustomProps,
    type PolymorphicComponentProps,
} from '@alfalab/core-components-polymorphic';
import { isIOS } from '@alfalab/core-components-shared';

import styles from './index.module.css';

export interface HapticButtonProps
    extends ComponentProps<'button'>,
        PolymorphicComponentProps<
            ElementType<ComposedPolymorphicProps<ComponentProps<'button'>>, 'button'>,
            ComposedPolymorphicProps<{ haptics?: HapticProps }>
        > {}

export const HapticButton = forwardRef<ComponentRef<'button'>, HapticButtonProps>(
    (
        {
            className,
            onClick,
            children,
            as: Component = 'button',
            customProps: {
                // haptics,
                customProps,
            } = {},
            ...restProps
        },
        ref,
    ) => {
        /*
         * const { disabled } = haptics ?? {};
         * const mergedDisabled = disabled || restProps.disabled;
         */
        const handleClick: MouseEventHandler<HTMLButtonElement> = (event) => {
            onClick?.(event);

            /*
             * if (mergedDisabled || event.defaultPrevented) {
             * }
             */
        };
        const handleInputClick: MouseEventHandler<HTMLInputElement> = (event) => {
            event.stopPropagation();
        };

        return (
            <Component
                {...restProps}
                {...passCustomProps(customProps)}
                className={cn(className, styles.component)}
                ref={ref}
                onClick={handleClick}
            >
                {children}
                {isIOS() && <HapticFallback onInputClick={handleInputClick} />}
            </Component>
        );
    },
);

HapticButton.displayName = 'HapticButton';
