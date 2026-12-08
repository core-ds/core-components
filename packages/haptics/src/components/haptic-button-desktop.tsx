import React, { type ComponentRef, forwardRef } from 'react';

import { ButtonDesktop, type ButtonDesktopProps } from '@alfalab/core-components-button/desktop';
import { PolymorphicA } from '@alfalab/core-components-haptics/components/a';
import { PolymorphicButton } from '@alfalab/core-components-haptics/components/button';
import { type WithHaptics } from '@alfalab/core-components-haptics/types';

export const HapticButtonDesktop = forwardRef<
    ComponentRef<typeof ButtonDesktop>,
    ButtonDesktopProps & WithHaptics
>(({ customProps, haptics, ...restProps }, ref) => (
    <ButtonDesktop
        {...restProps}
        ref={ref}
        PComponent={restProps.href ? PolymorphicA : PolymorphicButton}
        customProps={{ customProps, haptics }}
    />
));
