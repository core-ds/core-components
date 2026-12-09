import React, { type ComponentRef, forwardRef } from 'react';

import { PolymorphicInput } from '@alfalab/core-components-haptics/components/input';
import { type HapticProps, type WithHaptic } from '@alfalab/core-components-haptics/types';
import { type UnknownCustomProps } from '@alfalab/core-components-polymorphic/types';
import { Switch, type SwitchProps } from '@alfalab/core-components-switch';

export const HapticSwitch = forwardRef<ComponentRef<typeof Switch>, SwitchProps & WithHaptic>(
    ({ customProps, haptic, ...restProps }, ref) => (
        <Switch
            {...restProps}
            ref={ref}
            as={PolymorphicInput}
            customProps={
                { customProps, haptic } satisfies {
                    customProps?: UnknownCustomProps;
                    haptic?: HapticProps;
                }
            }
        />
    ),
);
