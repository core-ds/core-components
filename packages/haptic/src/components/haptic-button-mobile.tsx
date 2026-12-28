import React, { type ComponentRef, forwardRef } from 'react';

import { ButtonMobile, type ButtonMobileProps } from '@alfalab/core-components-button/mobile';
import { PolymorphicA } from '@alfalab/core-components-haptic/components/a';
import { PolymorphicButton } from '@alfalab/core-components-haptic/components/button';
import { type HapticProps, type WithHaptic } from '@alfalab/core-components-haptic/types';
import { type ComposedPolymorphicProps } from '@alfalab/core-components-polymorphic/types';

export const HapticButtonMobile = forwardRef<
    ComponentRef<typeof ButtonMobile>,
    ButtonMobileProps & WithHaptic
>(({ customProps, haptic, ...restProps }, ref) => {
    const nextCustomProps: ComposedPolymorphicProps<{ haptic?: HapticProps }> = {
        customProps,
        haptic,
    };

    return (
        <ButtonMobile
            {...restProps}
            ref={ref}
            PComponent={restProps.href ? PolymorphicA : PolymorphicButton}
            customProps={nextCustomProps}
        />
    );
});
