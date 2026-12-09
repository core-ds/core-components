import React, { type ComponentRef, forwardRef } from 'react';

import { Button, type ButtonProps } from '@alfalab/core-components-button';
import { PolymorphicA } from '@alfalab/core-components-haptics/components/a';
import { PolymorphicButton } from '@alfalab/core-components-haptics/components/button';
import { type HapticProps, type WithHaptic } from '@alfalab/core-components-haptics/types';
import { type UnknownCustomProps } from '@alfalab/core-components-polymorphic/types';

export const HapticButton = forwardRef<ComponentRef<typeof Button>, ButtonProps & WithHaptic>(
    ({ customProps, haptic, ...restProps }, ref) => (
        <Button
            {...restProps}
            ref={ref}
            PComponent={restProps.href ? PolymorphicA : PolymorphicButton}
            customProps={
                { customProps, haptic } satisfies {
                    customProps?: UnknownCustomProps;
                    haptic?: HapticProps;
                }
            }
        />
    ),
);
