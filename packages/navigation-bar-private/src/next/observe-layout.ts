export const observeLayout = (measure: () => void, elements: HTMLElement[]) => {
    measure();

    if (typeof ResizeObserver === 'undefined') {
        return undefined;
    }

    const observer = new ResizeObserver(measure);

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
};
