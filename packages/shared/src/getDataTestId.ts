function getDataTestId(dataTestId: string, element: string): string;
function getDataTestId(dataTestId?: string, element?: string): string | undefined;
function getDataTestId(dataTestId?: string, element?: string) {
    const elementPart = element ? `-${element.toLowerCase()}` : '';

    return dataTestId ? `${dataTestId}${elementPart}` : undefined;
}

export { getDataTestId };

/** Совместимость с прямым DOM-атрибутом без расширения публичных props компонентов. */
export function normalizeTestId<T extends object>(
    props: T,
): T extends unknown ? Omit<T, 'data-test-id'> & { dataTestId?: string } : never;
export function normalizeTestId(props: object) {
    if (!('data-test-id' in props)) return props;

    const { 'data-test-id': directId, ...rest } = props;

    if (typeof directId !== 'string' || ('dataTestId' in props && props.dataTestId !== undefined)) {
        return rest;
    }

    return { ...rest, dataTestId: directId };
}

/** Только для прежних контрактов, где атрибут и проп адресуют разные узлы. */
export function getDirectTestId(props: unknown) {
    return typeof props === 'object' &&
        props !== null &&
        'data-test-id' in props &&
        typeof props['data-test-id'] === 'string'
        ? props['data-test-id']
        : undefined;
}
