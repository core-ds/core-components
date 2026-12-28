import React from 'react';
import { renderToString } from 'react-dom/server';

import { Spoiler } from './Component';

describe('Spoiler: серверный рендеринг', () => {
    it.each(['text', 'element'] as const)(
        'в режиме %s скрывает и раскрывает содержимое без браузерных API',
        (mode) => {
            const onTransitionEnd = jest.fn();
            const renderMask = (visible: boolean) =>
                renderToString(
                    <Spoiler in={visible} mode={mode} onTransitionEnd={onTransitionEnd}>
                        <strong>Баланс</strong>
                    </Spoiler>,
                );
            const hidden = renderMask(true);
            const revealed = renderMask(false);
            const contentTag = /<(?:span|div)(?=[^>]*data-spoiler-content="")[^>]*>/;

            expect(hidden).toContain('<strong>Баланс</strong>');
            expect(hidden).toContain('data-state="hidden"');
            expect(hidden.match(contentTag)?.[0]).toContain('aria-hidden="true"');
            expect(hidden).not.toContain('<button');
            expect(revealed).toContain('<strong>Баланс</strong>');
            expect(revealed).toContain('data-state="revealed"');
            expect(revealed.match(contentTag)?.[0]).not.toContain('aria-hidden');
            expect(onTransitionEnd).not.toHaveBeenCalled();
        },
    );
});
