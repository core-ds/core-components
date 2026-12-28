import { createRef, type RefObject, useRef } from 'react';

export const useNodeRef = <T extends HTMLElement = HTMLTableSectionElement>() => {
    const nodeRefs = useRef<Map<string | number, RefObject<T>> | null>(null);

    const getNodeRef = (key: string | number) => {
        if (!nodeRefs.current) {
            nodeRefs.current = new Map();
        }

        let nodeRef = nodeRefs.current.get(key);

        if (!nodeRef) {
            nodeRef = createRef<T>();
            nodeRefs.current.set(key, nodeRef);
        }

        return nodeRef;
    };

    return { getNodeRef };
};
