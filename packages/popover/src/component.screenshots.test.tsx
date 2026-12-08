import {
    createPreview,
    generateTestCases,
    setupScreenshotTesting,
} from '@alfalab/core-components-screenshot-utils';

const screenshotTesting = setupScreenshotTesting({
    it,
    beforeAll,
    afterAll,
    expect,
});

describe('Popover', () =>
    createPreview(
        {
            componentName: 'Popover',
            testStory: false,
            knobs: {
                open: true,
            },
        },
        'alignItems: flex-start;paddingTop: 110px',
    ));

describe('Popover Positions', () =>
    screenshotTesting({
        cases: generateTestCases({
            componentName: 'Popover',
            subComponentName: 'PopoverPositions',
            testStory: false,
            knobs: {
                position: [
                    'top-start',
                    'top-end',
                    'bottom-start',
                    'bottom-end',
                    'left-start',
                    'left-end',
                    'right-start',
                    'right-end',
                ],
                tiny: [true, false],
            },
        }),
    })());
