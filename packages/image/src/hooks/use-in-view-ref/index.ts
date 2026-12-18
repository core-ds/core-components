import { type MutableRefObject, useEffect, useRef, useState } from 'react';

type Params = {
    inViewOption?: boolean;
};

/**
 * Хук для ленивой загрузки: возвращает ref и флаг видимости элемента во viewport.
 */
export const useInViewRef = (
    options?: Params,
): [MutableRefObject<HTMLImageElement | null>, boolean] => {
    const enabled = options?.inViewOption;
    const [inView, setInView] = useState<boolean>(!enabled);
    const ref = useRef<HTMLImageElement | null>(null);

    useEffect(() => {
        if (!enabled) {
            setInView(true);

            return undefined;
        }

        setInView(false);

        const element = ref.current;

        if (!element) {
            return undefined;
        }

        const observer = new IntersectionObserver(([entry], currentObserver) => {
            if (entry.isIntersecting) {
                setInView(true);
                currentObserver.disconnect();
            }
        });

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, [enabled]);

    return [ref, inView];
};
