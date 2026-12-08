import { useContext, useEffect, useRef } from 'react';

import { type NavigationBarPrivateNextProps } from '@alfalab/core-components-navigation-bar-private/next';

import { ModalContext } from '../../../../Context';

type Params = Pick<
    NavigationBarPrivateNextProps,
    'title' | 'children' | 'bottomAddons' | 'onClose'
>;

// todo избавиться от хука (используется в единственном экземпляре)
export const useBaseHeader = (params: Params) => {
    const { title, children, bottomAddons, onClose } = params;

    const {
        componentRef,
        headerHighlighted,
        onClose: handleCloseByContext,
        setHasHeader,
    } = useContext(ModalContext);

    const titleRef = useRef<HTMLDivElement>(null);

    const hasContent = Boolean(title || children || bottomAddons);

    const handleClose: NonNullable<Params['onClose']> = onClose ?? handleCloseByContext;

    useEffect(() => {
        setHasHeader(true);

        return () => {
            setHasHeader(false);
        };
    }, [setHasHeader]);

    return { headerHighlighted, hasContent, componentRef, titleRef, handleClose };
};
