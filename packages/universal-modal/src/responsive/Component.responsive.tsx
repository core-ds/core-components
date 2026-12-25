import React, { forwardRef } from 'react';

import { useIsDesktop } from '@alfalab/core-components-mq';
import { normalizeTestId } from '@alfalab/core-components-shared';

import { UniversalModalDesktop } from '../desktop';
import { UniversalModalMobile } from '../mobile';
import { type UniversalModalResponsiveProps } from '../typings';

import { ContentResponsive } from './components/content';
import { FooterResponsive } from './components/footer';
import { HeaderResponsive } from './components/header';

export const UniversalModal = forwardRef<HTMLDivElement, UniversalModalResponsiveProps>(
    (props, ref) => {
        const { children, breakpoint, defaultMatchMediaValue, dataTestId, ...restProps } =
            normalizeTestId(props);
        const isDesktop = useIsDesktop(breakpoint, defaultMatchMediaValue);

        const Component = isDesktop ? UniversalModalDesktop : UniversalModalMobile;

        return (
            <Component ref={ref} dataTestId={dataTestId} {...restProps}>
                {children}
            </Component>
        );
    },
);

export const UniversalModalResponsive = Object.assign(UniversalModal, {
    Header: HeaderResponsive,
    Content: ContentResponsive,
    Footer: FooterResponsive,
});

UniversalModalResponsive.displayName = 'UniversalModalResponsive';
