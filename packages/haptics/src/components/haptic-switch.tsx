import React, { type ComponentRef, forwardRef } from 'react';

import { PolymorphicInput } from '@alfalab/core-components-haptics/components/input';
import { type WithHaptics } from '@alfalab/core-components-haptics/types';
import { Switch, type SwitchProps } from '@alfalab/core-components-switch';

export const HapticSwitch = forwardRef<ComponentRef<typeof Switch>, SwitchProps & WithHaptics>(
    ({ customProps, haptics, ...restProps }, ref) => (
        <Switch
            {...restProps}
            ref={ref}
            as={PolymorphicInput}
            customProps={{ customProps, haptics }}
        />
    ),
);
