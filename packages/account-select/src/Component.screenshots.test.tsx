import {
    closeBrowser,
    matchHtml,
    openBrowserPage,
    STORYBOOK_URL,
} from '@alfalab/core-components-screenshot-utils';

import { ERRORS } from './constants';

describe.each([
    { platform: 'desktop', viewport: { width: 540, height: 420 } },
    { platform: 'mobile', viewport: { width: 375, height: 640 } },
])('AccountSelect $platform', ({ platform, viewport }) => {
    it('shows the closed field, options and card validation error', async () => {
        const session = await openBrowserPage(
            `${STORYBOOK_URL}?id=accountselect--account-select-${platform}`,
        );
        const { page } = session;
        const capture = () =>
            matchHtml({ page, expect, viewport, screenshotOpts: { fullPage: false } });

        try {
            await capture();

            await page.getByText('Элемент', { exact: true }).click();
            const addCard = page.getByRole('option', { name: 'Новая карта' });

            await addCard.waitFor();
            await capture();

            await addCard.click();
            await addCard.waitFor({ state: 'hidden' });
            const cardNumber = page.getByRole('textbox', { name: 'Номер карты' });

            await cardNumber.fill('1234');
            await cardNumber.blur();
            await page.getByText(ERRORS.CARD_NUMBER_ERROR, { exact: true }).waitFor();
            await capture();
        } finally {
            await closeBrowser(session);
        }
    });
});
