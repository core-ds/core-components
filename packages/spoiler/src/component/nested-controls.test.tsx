import React, { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Spoiler } from './Component';

describe.each(['text', 'element'] as const)('Вложенные элементы Spoiler: %s', (mode) => {
    beforeEach(() => {
        jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    });
    afterEach(() => jest.restoreAllMocks());

    it('оставляет фокус на внешнем контроле и сохраняет порядок Tab после раскрытия', async () => {
        const user = userEvent.setup();
        const onAction = jest.fn();
        const Example = () => {
            const [maskVisible, setMaskVisible] = useState(true);
            return (
                <>
                    <button
                        type='button'
                        aria-controls='details'
                        aria-expanded={!maskVisible}
                        onClick={() => setMaskVisible((value) => !value)}
                    >
                        Подробнее
                    </button>
                    <Spoiler in={maskVisible} mode={mode} id='details'>
                        <button type='button' onClick={onAction}>
                            Действие
                        </button>
                        <a href='#details'>К деталям</a>
                    </Spoiler>
                </>
            );
        };
        render(<Example />);
        const toggle = screen.getByRole('button', { name: 'Подробнее' });

        expect(screen.queryByRole('button', { name: 'Действие' })).not.toBeInTheDocument();
        await user.tab();
        expect(toggle).toHaveFocus();
        await user.keyboard('{Enter}');
        expect(toggle).toHaveFocus();

        const action = screen.getByRole('button', { name: 'Действие' });
        expect(action.parentElement?.closest('button, [role="button"]')).toBeNull();
        await user.tab();
        expect(action).toHaveFocus();
        await user.keyboard(' ');
        expect(onAction).toHaveBeenCalledTimes(1);
        expect(toggle).toHaveAttribute('aria-expanded', 'true');
        await user.tab();
        expect(screen.getByRole('link')).toHaveFocus();
    });

    it('сохраняет состояние дочерних компонентов за маской', async () => {
        const user = userEvent.setup();
        const Counter = () => {
            const [count, setCount] = useState(0);
            return (
                <button type='button' onClick={() => setCount((value) => value + 1)}>
                    {count}
                </button>
            );
        };
        const example = (maskVisible: boolean) => (
            <Spoiler mode={mode} in={maskVisible}>
                <Counter />
            </Spoiler>
        );
        const { rerender } = render(example(false));
        await user.click(screen.getByRole('button', { name: '0' }));
        rerender(example(true));
        expect(screen.queryByRole('button')).not.toBeInTheDocument();
        rerender(example(false));
        expect(screen.getByRole('button', { name: '1' })).toBeInTheDocument();
    });
});
