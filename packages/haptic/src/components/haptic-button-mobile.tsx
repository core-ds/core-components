import React, { type ComponentRef, forwardRef } from 'react';

import { ButtonMobile, type ButtonMobileProps } from '@alfalab/core-components-button/mobile';
import { PolymorphicA } from '@alfalab/core-components-haptic/components/a';
import { PolymorphicButton } from '@alfalab/core-components-haptic/components/button';
import { type WithHaptics } from '@alfalab/core-components-haptic/types';

export const HapticButtonMobile = forwardRef<
    ComponentRef<typeof ButtonMobile>,
    ButtonMobileProps & WithHaptics
>(({ customProps, haptics, ...restProps }, ref) => (
    <ButtonMobile
        {...restProps}
        ref={ref}
        PComponent={restProps.href ? PolymorphicA : PolymorphicButton}
        customProps={{ customProps, haptics }}
    />
));
