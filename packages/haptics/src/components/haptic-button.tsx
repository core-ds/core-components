import React, { type ComponentRef, forwardRef } from 'react';

import { Button, type ButtonProps } from '@alfalab/core-components-button';
import { PolymorphicA } from '@alfalab/core-components-haptics/components/a';
import { PolymorphicButton } from '@alfalab/core-components-haptics/components/button';
import { type WithHaptics } from '@alfalab/core-components-haptics/types';

export const HapticButton = forwardRef<ComponentRef<typeof Button>, ButtonProps & WithHaptics>(
    ({ customProps, haptics, ...restProps }, ref) => (
        <Button
            {...restProps}
            ref={ref}
            PComponent={restProps.href ? PolymorphicA : PolymorphicButton}
            customProps={{ customProps, haptics }}
        />
    ),
);
