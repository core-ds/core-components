import { isScrollLocked, lockScroll, unlockScroll } from './lockScroll';

const setScrollY = (value: number) => {
    Object.defineProperty(window, 'scrollY', { configurable: true, value });
};

describe('lockScroll', () => {
    const originalScrollTo = window.scrollTo;

    beforeEach(() => {
        window.scrollTo = jest.fn();
        document.body.removeAttribute('style');
        document.body.className = '';
        setScrollY(0);
    });

    afterAll(() => {
        window.scrollTo = originalScrollTo;
        setScrollY(0);
    });

    it('should shift body by current scroll position', () => {
        setScrollY(120);
        lockScroll();

        expect(isScrollLocked()).toBe(true);
        expect(document.body.style.top).toBe('-120px');
    });

    it('should restore styles and scroll position after unlock', () => {
        document.body.style.top = '5px';
        setScrollY(120);
        lockScroll();
        unlockScroll();

        expect(isScrollLocked()).toBe(false);
        expect(document.body.style.top).toBe('5px');
        expect(window.scrollTo).toHaveBeenCalledWith(0, 120);
    });

    it('should keep saved position when locked twice', () => {
        setScrollY(120);
        lockScroll();
        setScrollY(0);
        lockScroll();

        expect(document.body.style.top).toBe('-120px');

        unlockScroll();

        expect(window.scrollTo).toHaveBeenCalledWith(0, 120);
    });

    it('should do nothing on unlock when scroll is not locked', () => {
        unlockScroll();

        expect(window.scrollTo).not.toHaveBeenCalled();
    });
});
