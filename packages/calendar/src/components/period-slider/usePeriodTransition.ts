import { type MutableRefObject, useMemo, useRef } from 'react';

import { usePrevious } from '@alfalab/hooks';

import { type PeriodType } from './Component';

export const usePeriodTransition = (
    periodType: PeriodType,
    valueFrom?: Date,
    valueTo = valueFrom,
) => {
    const from = valueFrom?.getTime();
    const to = valueTo?.getTime();

    const previousFrom = usePrevious(from);
    const previousTo = usePrevious(to);

    const direction = useRef<'left' | 'right'>();
    const key = `${periodType}:${from}:${to}`;

    const transition = useMemo(() => {
        const nodeRef: MutableRefObject<HTMLElement | null> = { current: null };

        const setNodeRef = (node: HTMLElement | null) => {
            nodeRef.current = node;
        };

        return { key, nodeRef, setNodeRef };
    }, [key]);

    if (
        from !== undefined &&
        to !== undefined &&
        previousFrom !== undefined &&
        previousTo !== undefined &&
        (from !== previousFrom || to !== previousTo)
    ) {
        const goesBackward = from === previousFrom ? to < previousTo : from < previousFrom;

        direction.current = goesBackward ? 'right' : 'left';
    }

    return { ...transition, direction: direction.current };
};
