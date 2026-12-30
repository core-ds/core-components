import { type RefObject, useEffect, useState } from 'react';

export const useHeaderScroll = (
    scrollableParentRef: RefObject<HTMLDivElement> | undefined,
    limit: number | undefined,
    onScroll?: (scrollTop: number) => void,
) => {
    const [scrollTop, setScrollTop] = useState(0);

    useEffect(() => {
        const parent = scrollableParentRef?.current;

        if (!parent || limit === undefined) {
            return undefined;
        }

        const handleScroll = () => {
            const nextScrollTop = Math.min(Math.max(parent.scrollTop, 0), limit);

            onScroll?.(nextScrollTop);
            setScrollTop(nextScrollTop);
        };

        handleScroll();
        parent.addEventListener('scroll', handleScroll);

        return () => parent.removeEventListener('scroll', handleScroll);
    }, [scrollableParentRef, limit, onScroll]);

    return scrollTop;
};
