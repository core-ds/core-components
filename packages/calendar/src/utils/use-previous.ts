import { useRef, useState } from 'react';

export function usePrevious<T>(value: T): T | undefined {
    const currentRef = useRef(value);
    const [previous, setPrevious] = useState<T>();

    if (!Object.is(value, currentRef.current)) {
        setPrevious(currentRef.current);
        currentRef.current = value;
    }

    return previous;
}
