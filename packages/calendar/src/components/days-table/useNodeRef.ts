import { createRef, type RefObject, useRef } from 'react';

export const useNodeRef = <T extends HTMLElement = HTMLTableSectionElement>() => {
    const nodeRefs = useRef<Record<string | number, RefObject<T>>>({});

    const getNodeRef = (key: string | number) => {
        if (!nodeRefs.current[key]) {
            nodeRefs.current[key] = createRef<T>();
        }

        return nodeRefs.current[key];
    };

    return { getNodeRef };
};
