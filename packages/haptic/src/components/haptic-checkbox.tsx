import React, { type ComponentRef, forwardRef } from 'react';

import { Checkbox, type CheckboxProps } from '@alfalab/core-components-checkbox';
import { PolymorphicInput } from '@alfalab/core-components-haptic/components/input';
import { type WithHaptics } from '@alfalab/core-components-haptic/types';

export const HapticCheckbox = forwardRef<
    ComponentRef<typeof Checkbox>,
    CheckboxProps & WithHaptics
>(({ customProps, haptics, ...restProps }, ref) => (
    <Checkbox
        {...restProps}
        ref={ref}
        as={PolymorphicInput}
        customProps={{ customProps, haptics }}
    />
));
