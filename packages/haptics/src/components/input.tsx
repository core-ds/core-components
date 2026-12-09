import React, {
    type ComponentProps,
    type ComponentRef,
    type ElementType,
    forwardRef,
    type MouseEventHandler,
} from 'react';
import { useWebHaptics } from 'web-haptics/react';

import { type HapticProps } from '@alfalab/core-components-haptics/types';
import { passCustomProps } from '@alfalab/core-components-polymorphic';
import {
    type ComposedPolymorphicProps,
    type PolymorphicComponentProps,
} from '@alfalab/core-components-polymorphic/types';
import { isIOS } from '@alfalab/core-components-shared';

export interface PolymorphicInputProps
    extends ComponentProps<'input'>,
        PolymorphicComponentProps<
            ElementType<ComposedPolymorphicProps<ComponentProps<'input'>>, 'input'>,
            ComposedPolymorphicProps<{ haptic?: HapticProps }>
        > {}

export const PolymorphicInput = forwardRef<ComponentRef<'input'>, PolymorphicInputProps>(
    (
        {
            children,
            as: Component = 'input',
            customProps: { customProps, haptic: haptics } = {},
            onClick,
            ...restProps
        },
        ref,
    ) => {
        const { trigger } = useWebHaptics();
        const handleClick: MouseEventHandler<HTMLInputElement> = (event) => {
            onClick?.(event);

            if (
                restProps.type !== 'checkbox' ||
                event.defaultPrevented ||
                haptics?.disabled ||
                isIOS()
            ) {
                return;
            }

            trigger(haptics?.pattern);
        };

        return (
            <Component
                {...restProps}
                {...passCustomProps(customProps)}
                {...(restProps.type === 'checkbox' && isIOS() && !haptics?.disabled
                    ? { switch: '' }
                    : null)}
                ref={ref}
                onClick={handleClick}
            >
                {children}
            </Component>
        );
    },
);
