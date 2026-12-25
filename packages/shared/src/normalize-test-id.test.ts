import { getDirectTestId, normalizeTestId } from './getDataTestId';

it.each([null, undefined, true, 'custom'])('ignores non-object slot props: %p', (value) => {
    expect(getDirectTestId(value)).toBeUndefined();
});

describe('normalizeTestId', () => {
    it('keeps the original props when there is no direct attribute', () => {
        const props = { dataTestId: 'A' };

        expect(normalizeTestId(props)).toBe(props);
    });

    it('consumes the direct attribute without mutating the input', () => {
        const props = Object.freeze({ 'data-test-id': 'Row-A', title: 'Title' });

        expect(normalizeTestId(props)).toEqual({ dataTestId: 'Row-A', title: 'Title' });
        expect(normalizeTestId({ ...props, dataTestId: 'B' })).toEqual({
            dataTestId: 'B',
            title: 'Title',
        });
    });
});
