import React, { type ComponentRef, forwardRef } from 'react';

import { PolymorphicInput } from '@alfalab/core-components-haptic/components/input';
import { type HapticProps, type WithHaptic } from '@alfalab/core-components-haptic/types';
import { type ComposedPolymorphicProps } from '@alfalab/core-components-polymorphic/types';
import { Switch, type SwitchProps } from '@alfalab/core-components-switch';

export const HapticSwitch = forwardRef<ComponentRef<typeof Switch>, SwitchProps & WithHaptic>(
    ({ customProps, haptic, ...restProps }, ref) => {
        const nextCustomProps: ComposedPolymorphicProps<{ haptic?: HapticProps }> = {
            customProps,
            haptic,
        };

        return (
            <Switch {...restProps} ref={ref} as={PolymorphicInput} customProps={nextCustomProps} />
        );
    },
);
