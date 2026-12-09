import React, { type ComponentRef, forwardRef } from 'react';

import { ButtonDesktop, type ButtonDesktopProps } from '@alfalab/core-components-button/desktop';
import { PolymorphicA } from '@alfalab/core-components-haptics/components/a';
import { PolymorphicButton } from '@alfalab/core-components-haptics/components/button';
import { type HapticProps, type WithHaptic } from '@alfalab/core-components-haptics/types';
import { type UnknownCustomProps } from '@alfalab/core-components-polymorphic/types';

export const HapticButtonDesktop = forwardRef<
    ComponentRef<typeof ButtonDesktop>,
    ButtonDesktopProps & WithHaptic
>(({ customProps, haptic, ...restProps }, ref) => (
    <ButtonDesktop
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
