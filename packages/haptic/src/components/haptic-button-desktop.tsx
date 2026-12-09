import React, { type ComponentRef, forwardRef } from 'react';

import { ButtonDesktop, type ButtonDesktopProps } from '@alfalab/core-components-button/desktop';
import { PolymorphicA } from '@alfalab/core-components-haptic/components/a';
import { PolymorphicButton } from '@alfalab/core-components-haptic/components/button';
import { type HapticProps, type WithHaptic } from '@alfalab/core-components-haptic/types';
import { type ComposedPolymorphicProps } from '@alfalab/core-components-polymorphic/types';

export const HapticButtonDesktop = forwardRef<
    ComponentRef<typeof ButtonDesktop>,
    ButtonDesktopProps & WithHaptic
>(({ customProps, haptic, ...restProps }, ref) => {
    const nextCustomProps: ComposedPolymorphicProps<{ haptic?: HapticProps }> = {
        customProps,
        haptic,
    };

    return (
        <ButtonDesktop
            {...restProps}
            ref={ref}
            PComponent={restProps.href ? PolymorphicA : PolymorphicButton}
            customProps={nextCustomProps}
        />
    );
});
