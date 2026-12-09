import React, { type ComponentRef, forwardRef } from 'react';

import { Button, type ButtonProps } from '@alfalab/core-components-button';
import { PolymorphicA } from '@alfalab/core-components-haptic/components/a';
import { PolymorphicButton } from '@alfalab/core-components-haptic/components/button';
import { type HapticProps, type WithHaptic } from '@alfalab/core-components-haptic/types';
import { type ComposedPolymorphicProps } from '@alfalab/core-components-polymorphic/types';

export const HapticButton = forwardRef<ComponentRef<typeof Button>, ButtonProps & WithHaptic>(
    ({ customProps, haptic, ...restProps }, ref) => {
        const nextCustomProps: ComposedPolymorphicProps<{ haptic?: HapticProps }> = {
            customProps,
            haptic,
        };

        return (
            <Button
                {...restProps}
                ref={ref}
                PComponent={restProps.href ? PolymorphicA : PolymorphicButton}
                customProps={nextCustomProps}
            />
        );
    },
);
