import React, { type ComponentRef, forwardRef } from 'react';

import { ButtonMobile, type ButtonMobileProps } from '@alfalab/core-components-button/mobile';
import { PolymorphicA } from '@alfalab/core-components-haptics/components/a';
import { PolymorphicButton } from '@alfalab/core-components-haptics/components/button';
import { type HapticProps, type WithHaptic } from '@alfalab/core-components-haptics/types';
import { type UnknownCustomProps } from '@alfalab/core-components-polymorphic/types';

export const HapticButtonMobile = forwardRef<
    ComponentRef<typeof ButtonMobile>,
    ButtonMobileProps & WithHaptic
>(({ customProps, haptic, ...restProps }, ref) => (
    <ButtonMobile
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
));
