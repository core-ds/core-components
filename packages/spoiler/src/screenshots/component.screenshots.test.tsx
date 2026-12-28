import { type Locator, type Page } from 'playwright';

import {
    createStorybookUrl,
    setupScreenshotTesting,
} from '@alfalab/core-components-screenshot-utils';

import { DEFAULT_TRANSITION_MS, MILLISECONDS_PER_SECOND } from '../particles/constants';

const screenshotTesting = setupScreenshotTesting({
    it,
    beforeAll,
    afterAll,
    expect,
});

const createUrl = (
    subComponentName: 'Spoiler' | 'SpoilerText',
    hidden: boolean,
    colors: 'default' | 'inverted' = 'default',
) => {
    const url = createStorybookUrl({
        componentName: 'Spoiler',
        subComponentName,
        testStory: false,
        knobs: subComponentName === 'Spoiler' ? { in: hidden, colors } : {},
    });

    return `${url}&screenshot-state=${hidden ? 'hidden' : 'revealed'}`;
};

async function expectReducedMotionState(root: Locator, hidden: boolean) {
    const state = await root.evaluate((node) => {
        const content = node.querySelector('[data-spoiler-content]')!;
        const canvas = node.querySelector('[data-spoiler-canvas]')!;
        const style = getComputedStyle(content);
        const canvasStyle = getComputedStyle(canvas);

        return {
            state: node.getAttribute('data-state'),
            opacity: style.opacity,
            duration: style.transitionDuration,
            transform: style.transform,
            filter: style.filter,
            canvasTransform: canvasStyle.transform,
            canvasFilter: canvasStyle.filter,
            canvasDuration: canvasStyle.transitionDuration,
        };
    });

    expect(state).toEqual({
        state: hidden ? 'hidden' : 'revealed',
        opacity: hidden ? '0' : '1',
        duration: '0s',
        transform: 'none',
        filter: 'none',
        canvasTransform: 'none',
        canvasFilter: 'none',
        canvasDuration: '0s',
    });
}

describe(
    'Spoiler | screenshots',
    screenshotTesting({
        reducedMotion: 'reduce',
        cases: [
            ['hidden image', createUrl('Spoiler', true)],
            ['hidden inverted image', createUrl('Spoiler', true, 'inverted')],
            ['revealed image', createUrl('Spoiler', false)],
            ['hidden text', createUrl('SpoilerText', true)],
            ['revealed text', createUrl('SpoilerText', false)],
        ],
        evaluate: async (page: Page) => {
            const spoiler = page
                .locator('[data-state]')
                .filter({ has: page.locator('canvas[data-spoiler-canvas]') })
                .first();
            const query = new URL(page.url()).searchParams;
            const hidden = query.get('screenshot-state') === 'hidden';

            if (query.get('id') === 'spoiler--spoiler' && !hidden) {
                // У CSS-слоя та же длительность перехода, что у Canvas.
                await page.emulateMedia({ reducedMotion: 'no-preference' });
                const durations = await spoiler
                    .locator('canvas')
                    .evaluate((canvas) =>
                        getComputedStyle(canvas).transitionDuration.split(',').map(parseFloat),
                    );
                expect(new Set(durations)).toEqual(
                    new Set([DEFAULT_TRANSITION_MS / MILLISECONDS_PER_SECOND]),
                );
            }
            await page.emulateMedia({ reducedMotion: 'reduce' });
            if (query.get('id') === 'spoiler--spoiler-text') {
                // Два независимых внешних контрола меняют одно состояние.
                await page.getByRole('button', { name: /Скрыть сумму/ }).click();
                await expectReducedMotionState(spoiler, true);
                await page.getByText('Скрыть содержимое', { exact: true }).click();
                await expectReducedMotionState(spoiler, false);
                if (hidden) await page.getByRole('button', { name: /Скрыть сумму/ }).click();
            }

            await expectReducedMotionState(spoiler, hidden);
        },
        screenshotOpts: {
            fullPage: true,
        },
        viewport: {
            width: 480,
            height: 260,
        },
    }),
);
