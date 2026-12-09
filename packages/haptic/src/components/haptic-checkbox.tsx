import React, { type ComponentRef, forwardRef } from 'react';

import { Checkbox, type CheckboxProps } from '@alfalab/core-components-checkbox';
import { PolymorphicInput } from '@alfalab/core-components-haptic/components/input';
import { type HapticProps, type WithHaptic } from '@alfalab/core-components-haptic/types';
import { type ComposedPolymorphicProps } from '@alfalab/core-components-polymorphic/types';

export const HapticCheckbox = forwardRef<ComponentRef<typeof Checkbox>, CheckboxProps & WithHaptic>(
    ({ customProps, haptic, ...restProps }, ref) => {
        const nextCustomProps: ComposedPolymorphicProps<{ haptic?: HapticProps }> = {
            customProps,
            haptic,
        };

        return (
            <Checkbox
                {...restProps}
                ref={ref}
                as={PolymorphicInput}
                customProps={nextCustomProps}
            />
        );
    },
);
