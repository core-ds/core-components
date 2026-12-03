import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';

import { Spoiler } from '../component/Component';

import { measureText } from './geometry';

const mockEngine = {
    configure: jest.fn(),
    syncColor: jest.fn(),
    redraw: jest.fn(),
    layout: jest.fn(),
    setPlaying: jest.fn(),
    setOpen: jest.fn(),
    setInteraction: jest.fn(),
    setPointer: jest.fn(),
    clearPointer: jest.fn(),
    destroy: jest.fn(),
    whenSettled: jest.fn(),
};
const mockResizeCallbacks: ResizeObserverCallback[] = [];
const mockDisconnect = jest.fn();

jest.mock('./engine', () => ({
    ParticleEngine: jest.fn().mockImplementation(() => mockEngine),
}));
jest.mock('./geometry', () => ({ measureText: jest.fn() }));
jest.mock('@juggle/resize-observer', () => ({
    ResizeObserver: jest.fn().mockImplementation((callback: ResizeObserverCallback) => {
        mockResizeCallbacks.push(callback);
        return { observe: jest.fn(), disconnect: mockDisconnect };
    }),
}));

const flushMutations = () =>
    act(async () => {
        await Promise.resolve();
    });

describe('Связь DOM и анимации Spoiler', () => {
    let intersect: IntersectionObserverCallback;
    let media: MediaQueryList;
    const originalResize = window.ResizeObserver;
    const originalIntersection = window.IntersectionObserver;
    const originalMatchMedia = window.matchMedia;

    beforeEach(() => {
        jest.clearAllMocks();
        mockResizeCallbacks.length = 0;
        jest.mocked(measureText).mockReturnValue([{ x: 0, y: 0, width: 100, height: 20 }]);
        window.ResizeObserver = undefined as unknown as typeof ResizeObserver;
        window.IntersectionObserver = jest
            .fn()
            .mockImplementation((callback: IntersectionObserverCallback) => {
                intersect = callback;
                return { observe: jest.fn(), disconnect: jest.fn() };
            });
        media = Object.assign(new EventTarget(), { matches: false }) as MediaQueryList;
        window.matchMedia = jest.fn(() => media);
        jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
            {} as CanvasRenderingContext2D,
        );
    });

    afterEach(() => {
        jest.restoreAllMocks();
        window.ResizeObserver = originalResize;
        window.IntersectionObserver = originalIntersection;
        window.matchMedia = originalMatchMedia;
    });

    it('обновляет геометрию при изменении соседнего текста без resize', async () => {
        const Example = ({ prefix }: { prefix: string }) => (
            <p>
                {prefix}
                <Spoiler in>Длинный текст</Spoiler>
            </p>
        );
        const { container, rerender } = render(<Example prefix='9 ₽' />);
        await flushMutations();
        mockEngine.layout.mockClear();
        const wrapped = [
            { x: 0, y: 0, width: 40, height: 20 },
            { x: -20, y: 24, width: 60, height: 20 },
        ];
        jest.mocked(measureText).mockReturnValue(wrapped);

        rerender(<Example prefix='1000 ₽' />);
        await flushMutations();
        expect(mockEngine.layout).toHaveBeenLastCalledWith(wrapped);

        mockEngine.layout.mockClear();
        container.querySelector('p')?.prepend(document.createTextNode('Новая подпись '));
        await flushMutations();
        expect(mockEngine.layout).toHaveBeenCalledTimes(1);
    });

    it('не пересобирает облако при переключении, ready и внутренних записях canvas', async () => {
        const { container, rerender } = render(<Spoiler in>Секрет</Spoiler>);
        await flushMutations();
        mockEngine.layout.mockClear();

        rerender(<Spoiler in={false}>Секрет</Spoiler>);
        await flushMutations();
        expect(mockEngine.setOpen).toHaveBeenLastCalledWith(true);
        rerender(<Spoiler in>Секрет</Spoiler>);
        container.querySelector('canvas')!.style.width = '120px';
        await flushMutations();

        expect(mockEngine.setOpen).toHaveBeenLastCalledWith(false);
        expect(mockEngine.layout).not.toHaveBeenCalled();
    });

    it('перемеряет текст при изменении внешнего оформления', async () => {
        const { rerender } = render(<Spoiler in>Секрет</Spoiler>);
        await flushMutations();
        mockEngine.layout.mockClear();

        rerender(
            <Spoiler in className='large' style={{ fontSize: 30, borderTopLeftRadius: 8 }}>
                Секрет
            </Spoiler>,
        );
        await flushMutations();

        expect(mockEngine.configure).toHaveBeenLastCalledWith(8, 30);
        expect(mockEngine.layout).toHaveBeenCalledTimes(1);
    });

    it('для элемента исключает прозрачный запас hover из размера исходной маски', () => {
        render(
            <Spoiler in mode='element'>
                <img src='/image.png' alt='Сад' />
            </Spoiler>,
        );
        act(() =>
            mockResizeCallbacks[0](
                [{ contentRect: { width: 248, height: 152 } } as ResizeObserverEntry],
                {} as ResizeObserver,
            ),
        );
        expect(mockEngine.layout).toHaveBeenLastCalledWith([
            { x: 0, y: 0, width: 240, height: 144 },
        ]);
        expect(measureText).not.toHaveBeenCalled();
    });

    it('не меняет прямоугольную геометрию элемента при смене скруглений', async () => {
        const { rerender } = render(
            <Spoiler in mode='element'>
                Секрет
            </Spoiler>,
        );
        act(() =>
            mockResizeCallbacks[0](
                [{ contentRect: { width: 158, height: 158 } } as ResizeObserverEntry],
                {} as ResizeObserver,
            ),
        );
        mockEngine.layout.mockClear();

        rerender(
            <Spoiler
                in
                mode='element'
                style={{
                    borderTopLeftRadius: '50%',
                    borderTopRightRadius: '50%',
                    borderBottomRightRadius: '50%',
                    borderBottomLeftRadius: '50%',
                }}
            >
                Секрет
            </Spoiler>,
        );
        await flushMutations();

        expect(mockEngine.layout).toHaveBeenLastCalledWith([
            { x: 0, y: 0, width: 150, height: 150 },
        ]);
        expect(mockEngine.configure).toHaveBeenLastCalledWith(0, expect.any(Number));
    });

    it('учитывает reduced motion при монтировании и изменении настройки', () => {
        Object.assign(media, { matches: true });
        render(<Spoiler in>Секрет</Spoiler>);
        expect(mockEngine.setPlaying).toHaveBeenLastCalledWith(false);

        act(() => {
            Object.assign(media, { matches: false });
            media.dispatchEvent(new Event('change'));
        });
        expect(mockEngine.setPlaying).toHaveBeenLastCalledWith(true);
        act(() => {
            Object.assign(media, { matches: true });
            media.dispatchEvent(new Event('change'));
        });
        expect(mockEngine.setPlaying).toHaveBeenLastCalledWith(false);
    });

    it('останавливает частицы перед раскрытием, если reduced motion включён, но change ещё не доставлен', () => {
        const { rerender } = render(<Spoiler in>Секрет</Spoiler>);
        expect(mockEngine.setPlaying).toHaveBeenLastCalledWith(true);
        mockEngine.setPlaying.mockClear();
        mockEngine.setOpen.mockClear();

        Object.assign(media, { matches: true });
        rerender(<Spoiler in={false}>Секрет</Spoiler>);

        expect(mockEngine.setPlaying).toHaveBeenCalledWith(false);
        expect(mockEngine.setOpen).toHaveBeenCalledWith(true);
        expect(mockEngine.setPlaying.mock.invocationCallOrder[0]).toBeLessThan(
            mockEngine.setOpen.mock.invocationCallOrder[0],
        );
    });

    it('приостанавливает движение вне экрана и возобновляет при возвращении', () => {
        render(<Spoiler in>Секрет</Spoiler>);
        act(() =>
            intersect(
                [{ isIntersecting: false } as IntersectionObserverEntry],
                {} as IntersectionObserver,
            ),
        );
        expect(mockEngine.setPlaying).toHaveBeenLastCalledWith(false);
        act(() =>
            intersect(
                [{ isIntersecting: true } as IntersectionObserverEntry],
                {} as IntersectionObserver,
            ),
        );
        expect(mockEngine.setPlaying).toHaveBeenLastCalledWith(true);
    });

    it('синхронизирует цвет без пересборки геометрии', async () => {
        const { rerender } = render(<Spoiler in>Секрет</Spoiler>);
        await flushMutations();
        mockEngine.layout.mockClear();
        mockEngine.syncColor.mockReturnValueOnce(true);
        mockEngine.redraw.mockClear();

        rerender(
            <Spoiler in colors='inverted'>
                Секрет
            </Spoiler>,
        );
        await flushMutations();

        expect(mockEngine.redraw).toHaveBeenCalled();
        expect(mockEngine.layout).not.toHaveBeenCalled();
    });

    it('обновляет цвета статичной темы без перезапуска анимации', async () => {
        Object.assign(media, { matches: true });
        const { rerender } = render(<Spoiler in>Секрет</Spoiler>);
        await flushMutations();
        jest.clearAllMocks();
        mockEngine.syncColor.mockReturnValueOnce(true);

        rerender(
            <Spoiler in colors='inverted'>
                Секрет
            </Spoiler>,
        );
        await flushMutations();

        expect(mockEngine.redraw).toHaveBeenCalled();
        expect(mockEngine.layout).not.toHaveBeenCalled();
        expect(mockEngine.setPlaying).not.toHaveBeenCalled();
        expect(mockEngine.destroy).not.toHaveBeenCalled();
    });

    it.each(['text', 'element'] as const)(
        'в режиме %s передаёт движение мыши без пересборки облака и раскрытия содержимого',
        async (mode) => {
            render(
                <Spoiler in mode={mode} dataTestId='root'>
                    Секрет
                </Spoiler>,
            );
            await flushMutations();
            const root = screen.getByTestId('root');
            jest.clearAllMocks();

            fireEvent.pointerEnter(root);
            fireEvent(
                root,
                Object.assign(new Event('pointermove'), {
                    pointerType: 'mouse',
                    clientX: 150,
                    clientY: 90,
                }),
            );
            fireEvent.pointerLeave(root);
            fireEvent.pointerCancel(root);
            await flushMutations();

            expect(mockEngine.setPointer).toHaveBeenCalledWith(150, 90);
            expect(mockEngine.clearPointer).toHaveBeenCalledTimes(2);
            expect(measureText).not.toHaveBeenCalled();
            expect(mockEngine.layout).not.toHaveBeenCalled();
            expect(mockEngine.configure).not.toHaveBeenCalled();
            expect(mockEngine.setOpen).not.toHaveBeenCalled();
            expect(root).toHaveAttribute('data-state', 'hidden');
        },
    );

    it('не реагирует на touch и очищает наведение при прокрутке и потере фокуса окна', () => {
        render(
            <Spoiler in dataTestId='root'>
                Секрет
            </Spoiler>,
        );
        const root = screen.getByTestId('root');

        fireEvent(root, Object.assign(new Event('pointermove'), { pointerType: 'touch' }));
        expect(mockEngine.setPointer).not.toHaveBeenCalled();
        fireEvent.scroll(document);
        fireEvent.blur(window);
        expect(mockEngine.clearPointer).toHaveBeenCalledTimes(2);
    });

    it.each(['text', 'element'] as const)(
        'в режиме %s отключает обе реакции на мышь, сохраняя движение и раскрытие',
        async (mode) => {
            const { rerender } = render(
                <Spoiler
                    in
                    mode={mode}
                    dataTestId='root'
                    expandOnHover={false}
                    repelParticlesOnHover={false}
                >
                    Секрет
                </Spoiler>,
            );
            await flushMutations();
            const root = screen.getByTestId('root');

            expect(mockEngine.setPlaying).toHaveBeenLastCalledWith(true);
            expect(root).not.toHaveAttribute('expandonhover');
            expect(root).not.toHaveAttribute('repelparticlesonhover');
            expect(mockEngine.setInteraction).toHaveBeenLastCalledWith(false, false);
            mockEngine.layout.mockClear();
            fireEvent(
                root,
                Object.assign(new Event('pointermove'), {
                    pointerType: 'mouse',
                    clientX: 150,
                    clientY: 90,
                }),
            );
            fireEvent.pointerLeave(root);
            fireEvent.scroll(document);
            expect(mockEngine.setPointer).not.toHaveBeenCalled();
            expect(mockEngine.clearPointer).not.toHaveBeenCalled();
            expect(mockEngine.layout).not.toHaveBeenCalled();

            rerender(
                <Spoiler
                    in={false}
                    mode={mode}
                    dataTestId='root'
                    expandOnHover={false}
                    repelParticlesOnHover={false}
                >
                    Секрет
                </Spoiler>,
            );
            expect(root).toHaveAttribute('data-state', 'revealed');
            expect(mockEngine.setOpen).toHaveBeenLastCalledWith(true);
        },
    );

    it.each(['text', 'element'] as const)(
        'в режиме %s меняет эффекты независимо, не сбрасывая курсор и облако',
        async (mode) => {
            const { rerender } = render(
                <Spoiler in mode={mode} dataTestId='root'>
                    Секрет
                </Spoiler>,
            );
            await flushMutations();
            expect(mockEngine.setInteraction).toHaveBeenLastCalledWith(true, true);
            const root = screen.getByTestId('root');
            jest.clearAllMocks();

            for (const [expandOnHover, repelParticlesOnHover] of [
                [false, true],
                [true, false],
            ]) {
                rerender(
                    <Spoiler
                        in
                        mode={mode}
                        expandOnHover={expandOnHover}
                        repelParticlesOnHover={repelParticlesOnHover}
                    >
                        Секрет
                    </Spoiler>,
                );
                await flushMutations();
                expect(mockEngine.setInteraction).toHaveBeenLastCalledWith(
                    expandOnHover,
                    repelParticlesOnHover,
                );
                fireEvent(
                    root,
                    Object.assign(new Event('pointermove'), {
                        pointerType: 'mouse',
                        clientX: 150,
                        clientY: 90,
                    }),
                );
                expect(mockEngine.setPointer).toHaveBeenLastCalledWith(150, 90);
            }

            expect(mockEngine.clearPointer).not.toHaveBeenCalled();
            expect(mockEngine.layout).not.toHaveBeenCalled();
            expect(mockEngine.destroy).not.toHaveBeenCalled();
            expect(mockEngine.setOpen).not.toHaveBeenCalled();
            expect(mockEngine.setPlaying).not.toHaveBeenCalled();
            expect(root).not.toHaveAttribute('expandonhover');
            expect(root).not.toHaveAttribute('repelparticlesonhover');
        },
    );

    it.each(['text', 'element'] as const)(
        'в режиме %s включает и отключает hover без пересоздания частиц и сброса состояния',
        async (mode) => {
            const { rerender } = render(
                <Spoiler in mode={mode} dataTestId='root'>
                    Секрет
                </Spoiler>,
            );
            await flushMutations();
            const root = screen.getByTestId('root');
            const movePointer = () =>
                fireEvent(
                    root,
                    Object.assign(new Event('pointermove'), {
                        pointerType: 'mouse',
                        clientX: 150,
                        clientY: 90,
                    }),
                );
            movePointer();
            expect(mockEngine.setPointer).toHaveBeenCalledWith(150, 90);
            jest.clearAllMocks();

            rerender(
                <Spoiler in mode={mode} expandOnHover={false} repelParticlesOnHover={false}>
                    Секрет
                </Spoiler>,
            );
            await flushMutations();
            expect(mockEngine.clearPointer).toHaveBeenCalledTimes(1);
            movePointer();
            expect(mockEngine.setPointer).not.toHaveBeenCalled();

            rerender(
                <Spoiler in mode={mode} expandOnHover repelParticlesOnHover>
                    Секрет
                </Spoiler>,
            );
            await flushMutations();
            movePointer();
            expect(mockEngine.setPointer).toHaveBeenCalledTimes(1);
            expect(mockEngine.layout).not.toHaveBeenCalled();
            expect(measureText).not.toHaveBeenCalled();
            expect(mockEngine.destroy).not.toHaveBeenCalled();
            expect(mockEngine.setOpen).not.toHaveBeenCalled();
            expect(mockEngine.setPlaying).not.toHaveBeenCalled();
            expect(root).toHaveAttribute('data-state', 'hidden');
        },
    );

    it('после размонтирования прекращает обработку геометрии и изменений среды', async () => {
        const { unmount } = render(
            <Spoiler in dataTestId='root'>
                Секрет
            </Spoiler>,
        );
        const root = screen.getByTestId('root');
        await flushMutations();
        unmount();
        mockEngine.layout.mockClear();
        mockEngine.setPlaying.mockClear();
        mockEngine.clearPointer.mockClear();

        act(() =>
            mockResizeCallbacks[0](
                [{ contentRect: { width: 20, height: 20 } } as ResizeObserverEntry],
                {} as ResizeObserver,
            ),
        );
        act(() => media.dispatchEvent(new Event('change')));
        fireEvent(root, Object.assign(new Event('pointermove'), { pointerType: 'mouse' }));
        fireEvent.pointerLeave(root);
        fireEvent.blur(window);
        fireEvent.scroll(document);

        expect(mockEngine.layout).not.toHaveBeenCalled();
        expect(mockEngine.setPlaying).not.toHaveBeenCalled();
        expect(mockEngine.destroy).toHaveBeenCalledTimes(1);
        expect(mockDisconnect).toHaveBeenCalledTimes(1);
        expect(mockEngine.setPointer).not.toHaveBeenCalled();
        expect(mockEngine.clearPointer).not.toHaveBeenCalled();
    });

    it('при недоступном canvas сохраняет скрытие и раскрытие', () => {
        jest.mocked(HTMLCanvasElement.prototype.getContext).mockReturnValue(null);
        const { container, rerender } = render(<Spoiler in>Секрет</Spoiler>);
        expect(container.querySelector('[data-spoiler-content]')).toHaveAttribute('inert');
        rerender(<Spoiler in={false}>Секрет</Spoiler>);
        expect(container.querySelector('[data-spoiler-content]')).not.toHaveAttribute('inert');
        expect(mockEngine.layout).not.toHaveBeenCalled();
    });

    it('сообщает о завершении только после CSS-перехода и последнего кадра частиц', async () => {
        jest.useFakeTimers();
        try {
            let finishParticles: () => void;
            mockEngine.whenSettled.mockImplementationOnce((finish: () => void) => {
                finishParticles = finish;
                return () => undefined;
            });
            const onEnd = jest.fn();
            const { rerender } = render(
                <Spoiler in onTransitionEnd={onEnd}>
                    Секрет
                </Spoiler>,
            );
            rerender(
                <Spoiler in={false} onTransitionEnd={onEnd}>
                    Секрет
                </Spoiler>,
            );

            await act(async () => {
                jest.advanceTimersByTime(1000);
            });
            expect(onEnd).not.toHaveBeenCalled();
            await act(async () => {
                finishParticles();
            });
            expect(onEnd.mock.calls).toEqual([[false]]);
        } finally {
            jest.useRealTimers();
        }
    });
});
