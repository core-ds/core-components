import { type RefObject, useState } from 'react';

import { useLayoutEffect_SAFE_FOR_SSR } from '@alfalab/hooks';

import { observeLayout } from './observe-layout';

export type ImageHeaderMeasurements = {
    headerHeight: number;
    heightBelowNavigation: number;
    imageEndScrollTop: number;
};

type ImageHeaderMeasurementParams = {
    headerRef: RefObject<HTMLDivElement>;
    navigationRef: RefObject<HTMLDivElement>;
    imageUnderRef?: RefObject<HTMLDivElement>;
    observeNavigation: boolean;
};

export const useImageHeaderMeasurements = ({
    headerRef,
    navigationRef,
    imageUnderRef,
    observeNavigation,
}: ImageHeaderMeasurementParams) => {
    const [measurements, setMeasurements] = useState<ImageHeaderMeasurements>({
        headerHeight: 0,
        heightBelowNavigation: 0,
        imageEndScrollTop: 0,
    });

    useLayoutEffect_SAFE_FOR_SSR(() => {
        const header = headerRef.current;
        const navigation = navigationRef.current;

        if (!header || !navigation) {
            return undefined;
        }

        const measure = () => {
            const paddingTop = parseFloat(getComputedStyle(header).paddingTop) || 0;
            const navigationBottom = paddingTop + navigation.offsetHeight;
            const imageUnder = imageUnderRef?.current;
            const headerHeight = header.offsetHeight;
            const heightBelowNavigation = Math.max(0, headerHeight - navigationBottom);
            const imageEndScrollTop = imageUnder
                ? Math.max(0, imageUnder.offsetTop + imageUnder.offsetHeight - navigationBottom)
                : 0;

            setMeasurements((previous) => {
                if (
                    previous.headerHeight === headerHeight &&
                    previous.heightBelowNavigation === heightBelowNavigation &&
                    previous.imageEndScrollTop === imageEndScrollTop
                ) {
                    return previous;
                }

                return { headerHeight, heightBelowNavigation, imageEndScrollTop };
            });
        };

        return observeLayout(measure, observeNavigation ? [header, navigation] : [header]);
    }, [headerRef, navigationRef, imageUnderRef, observeNavigation]);

    return measurements;
};
