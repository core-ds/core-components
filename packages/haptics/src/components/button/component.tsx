import React, {
    type ComponentProps,
    type ComponentRef,
    type ElementType,
    forwardRef,
    type MouseEventHandler,
} from 'react';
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

export interface PolymorphicButtonProps
    extends ComponentProps<'button'>,
        PolymorphicComponentProps<
            ElementType<ComposedPolymorphicProps<ComponentProps<'button'>>, 'button'>,
            ComposedPolymorphicProps<{ haptics?: HapticProps }>
        > {}

export const PolymorphicButton = forwardRef<ComponentRef<'button'>, PolymorphicButtonProps>(
    (
        {
            className,
            onClick,
            children,
            as: Component = 'button',
            customProps: { customProps, haptics } = {},
            ...restProps
        },
        ref,
    ) => {
        const { trigger } = useWebHaptics();
        const handleClick: MouseEventHandler<HTMLButtonElement> = (event) => {
            onClick?.(event);

            if (event.defaultPrevented || haptics?.disabled || isIOS()) {
                return;
            }

            trigger(haptics?.pattern);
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
                <HapticFallback disabled={haptics?.disabled} onInputClick={handleInputClick} />
            </Component>
        );
    },
);
