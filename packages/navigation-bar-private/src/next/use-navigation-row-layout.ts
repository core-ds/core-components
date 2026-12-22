import { useRef, useState } from 'react';

import { useLayoutEffect_SAFE_FOR_SSR } from '@alfalab/hooks';

import { getUniversalModalTitleMargin, type TitleMarginResult } from './get-title-margin';
import { type NavigationRowBaseProps } from './types';

type NavigationRowLayout = TitleMarginResult & { centeredInset: number };

type NavigationRowLayoutParams = Pick<
    NavigationRowBaseProps,
    'hasBackButton' | 'hasCloser' | 'headerMode' | 'leftAddons' | 'rightAddons'
> & {
    hasMainContent: boolean;
};

export const useNavigationRowLayout = ({
    headerMode,
    hasMainContent,
    hasBackButton,
    hasCloser,
    leftAddons,
    rightAddons,
}: NavigationRowLayoutParams) => {
    const leftAddonsRef = useRef<HTMLDivElement>(null);
    const rightAddonsRef = useRef<HTMLDivElement>(null);
    const [layout, setLayout] = useState<NavigationRowLayout>({
        contentMargin: { left: 0, right: 0 },
        centeredInset: 0,
    });

    useLayoutEffect_SAFE_FOR_SSR(() => {
        const leftAddonsWidth = leftAddonsRef.current?.offsetWidth || 0;
        const rightAddonsWidth = rightAddonsRef.current?.offsetWidth || 0;
        const { contentMargin, mainLineMargin } = getUniversalModalTitleMargin({
            headerMode,
            hasBackButton: Boolean(hasBackButton),
            hasCloser: Boolean(hasCloser),
            hasLeftAddons: Boolean(leftAddons),
            hasRightAddons: Boolean(rightAddons),
            leftAddonsWidth,
            rightAddonsWidth,
        });
        const centeredInset = Math.max(leftAddonsWidth, rightAddonsWidth);

        setLayout((prev) => {
            const hasLayoutChanged =
                prev.contentMargin.left !== contentMargin.left ||
                prev.contentMargin.right !== contentMargin.right ||
                prev.mainLineMargin?.left !== mainLineMargin?.left ||
                prev.mainLineMargin?.right !== mainLineMargin?.right ||
                prev.centeredInset !== centeredInset;

            return hasLayoutChanged ? { contentMargin, mainLineMargin, centeredInset } : prev;
        });
    }, [headerMode, hasMainContent, leftAddons, rightAddons, hasBackButton, hasCloser]);

    return { ...layout, leftAddonsRef, rightAddonsRef };
};
