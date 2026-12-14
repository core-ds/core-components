import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';

import { Spoiler } from './Component';

describe('Spoiler', () => {
    beforeEach(() => {
        jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    });
    afterEach(() => jest.restoreAllMocks());

    it.each(['text', 'element'] as const)(
        'в режиме %s маской управляет только потребитель',
        (mode) => {
            const example = (maskVisible: boolean) => (
                <Spoiler in={maskVisible} mode={mode} dataTestId='root'>
                    Баланс
                </Spoiler>
            );
            const { rerender } = render(example(true));
            const root = screen.getByTestId('root');
            const content = screen.getByText('Баланс');

            fireEvent.click(root);
            fireEvent.keyDown(root, { key: 'Enter' });
            expect(content).toHaveAttribute('aria-hidden', 'true');
            expect(content).toHaveAttribute('inert');
            expect(root).not.toHaveAttribute('role');
            expect(root).not.toHaveAttribute('tabindex');
            expect(root).not.toHaveAttribute('in');
            expect(screen.queryByRole('button', { hidden: true })).not.toBeInTheDocument();

            rerender(example(false));
            expect(content).not.toHaveAttribute('aria-hidden');
            expect(content).not.toHaveAttribute('inert');
            rerender(example(true));
            expect(content).toHaveAttribute('aria-hidden', 'true');
            expect(content).toHaveAttribute('inert');
        },
    );

    it('передаёт HTML-атрибуты и обработчики на корень, не делая его собственным триггером', () => {
        const ref = React.createRef<HTMLElement>();
        const onClick = jest.fn();
        const onKeyDown = jest.fn();
        render(
            <Spoiler
                in
                ref={ref}
                role='group'
                aria-label='Счёт'
                tabIndex={0}
                onClick={onClick}
                onKeyDown={onKeyDown}
            >
                Баланс
            </Spoiler>,
        );
        const root = screen.getByRole('group', { name: 'Счёт' });
        expect(ref.current).toBe(root);
        expect(root).toHaveAttribute('tabindex', '0');
        fireEvent.click(root);
        fireEvent.keyDown(root, { key: ' ' });
        expect(onClick).toHaveBeenCalledTimes(1);
        expect(onKeyDown).toHaveBeenCalledTimes(1);
        expect(screen.getByText('Баланс')).toHaveAttribute('inert');
    });

    it('не смешивает нативный hidden с состоянием маски', () => {
        render(
            <Spoiler in={false} hidden dataTestId='root'>
                Баланс
            </Spoiler>,
        );
        expect(screen.getByTestId('root')).toHaveAttribute('hidden');
        expect(screen.getByText('Баланс')).not.toHaveAttribute('aria-hidden');
    });

    describe('Завершение перехода', () => {
        const originalMatchMedia = window.matchMedia;
        let media: MediaQueryList;
        const advance = (ms: number) =>
            act(() => {
                jest.advanceTimersByTime(ms);
            });
        const example = (maskVisible: boolean, onTransitionEnd: (visible: boolean) => void) => (
            <Spoiler in={maskVisible} onTransitionEnd={onTransitionEnd}>
                Баланс
            </Spoiler>
        );

        beforeEach(() => {
            jest.useFakeTimers();
            media = Object.assign(new EventTarget(), { matches: false }) as MediaQueryList;
            window.matchMedia = jest.fn(() => media);
        });
        afterEach(() => {
            jest.useRealTimers();
            window.matchMedia = originalMatchMedia;
        });

        it('не сообщает о монтировании и один раз завершает переход в каждую сторону даже без Canvas', () => {
            const onEnd = jest.fn();
            const { rerender } = render(example(true, onEnd));
            advance(1000);
            expect(onEnd).not.toHaveBeenCalled();

            rerender(example(false, onEnd));
            expect(onEnd).not.toHaveBeenCalled();
            advance(1000);
            rerender(example(false, onEnd));
            advance(1000);
            expect(onEnd.mock.calls).toEqual([[false]]);
            rerender(example(true, onEnd));
            advance(1000);
            expect(onEnd.mock.calls).toEqual([[false], [true]]);
        });

        it('при развороте отменяет предыдущее завершение и вызывает актуальный обработчик', () => {
            const first = jest.fn();
            const latest = jest.fn();
            const { rerender } = render(example(true, first));
            rerender(example(false, first));
            advance(150);
            rerender(example(true, first));
            rerender(example(true, latest));
            advance(1000);

            expect(first).not.toHaveBeenCalled();
            expect(latest.mock.calls).toEqual([[true]]);
        });

        it('не сообщает о завершении, пока переход второго слоя ещё идёт', async () => {
            const onEnd = jest.fn();
            const { container, rerender } = render(example(true, onEnd));
            const content = screen.getByText('Баланс');
            const canvas = container.querySelector('canvas')!;
            let finishContent: () => void;
            let finishCanvas: () => void;
            const contentDone = new Promise<void>((resolve) => {
                finishContent = resolve;
            });
            const canvasDone = new Promise<void>((resolve) => {
                finishCanvas = resolve;
            });
            Object.defineProperty(content, 'getAnimations', {
                value: () => [{ transitionProperty: 'opacity', finished: contentDone }],
            });
            Object.defineProperty(canvas, 'getAnimations', {
                value: () => [{ transitionProperty: 'transform', finished: canvasDone }],
            });

            rerender(example(false, onEnd));
            await act(async () => {
                finishContent();
            });
            expect(onEnd).not.toHaveBeenCalled();
            await act(async () => {
                finishCanvas();
            });
            expect(onEnd.mock.calls).toEqual([[false]]);
            advance(1000);
            expect(onEnd).toHaveBeenCalledTimes(1);
        });

        it('при reduced motion сообщает о смене состояния без ожидания CSS-события', () => {
            Object.assign(media, { matches: true });
            const onEnd = jest.fn();
            const { rerender } = render(example(false, onEnd));
            expect(onEnd).not.toHaveBeenCalled();
            rerender(example(true, onEnd));
            expect(onEnd.mock.calls).toEqual([[true]]);
            rerender(example(false, onEnd));
            advance(1000);
            expect(onEnd.mock.calls).toEqual([[true], [false]]);
        });

        it('не вызывает обработчик после размонтирования', () => {
            const onEnd = jest.fn();
            const { rerender, unmount } = render(example(false, onEnd));
            rerender(example(true, onEnd));
            unmount();
            advance(1000);
            expect(onEnd).not.toHaveBeenCalled();
        });

        it('при включении reduced motion завершает текущий переход без второго вызова по таймеру', () => {
            const onEnd = jest.fn();
            const { rerender } = render(example(true, onEnd));
            rerender(example(false, onEnd));
            advance(100);
            expect(onEnd).not.toHaveBeenCalled();
            act(() => {
                Object.assign(media, { matches: true });
                media.dispatchEvent(new Event('change'));
            });
            expect(onEnd.mock.calls).toEqual([[false]]);
            advance(1000);
            expect(onEnd).toHaveBeenCalledTimes(1);
        });
    });
});
