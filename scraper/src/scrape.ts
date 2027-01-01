import { promises as fs2 } from 'node:fs';
import { chromium, type Browser } from 'playwright';

import type { CallDetails } from '#shared/call-list.schema.ts';

import { scrapedCallListSchema, type ScrapedCall } from './call.schema.ts';

const screenshotsPath = 'dist/screenshots';

export default async function scrapePage(url: string, password: string): Promise<CallDetails[]> {
  // step 1 - setup
  const browser: Browser = await chromium.launch();

  try {
    const browserContext = await browser.newContext();
    const page = await browserContext.newPage();
    await fs2.mkdir(screenshotsPath, { recursive: true });

    // step 2 - navigate to page
    try {
      await page.goto(url);
      await page.screenshot({ path: `${screenshotsPath}/login-page.png` });

      console.log(`Navigated to ${url}`);
    } catch (error) {
      throw new Error(`Could not open ${url}`, { cause: error });
    }

    // step 3 - fill in/out login-form
    try {
      await page.getByLabel('FRITZ!Box-Kennwort').fill(password);
      await page.getByRole('button', { name: 'Anmelden' }).click();

      await page.getByRole('navigation').and(page.locator('#menuBox')).waitFor();
      await page.screenshot({ path: `${screenshotsPath}/after-login.png` });

      console.log(`Logged in successfully`);
    } catch (error) {
      throw new Error('Login failed', { cause: error });
    }

    // step 4 - open telephone menu, go to my-numbers and open quality tab
    try {
      await page.getByRole('link', { name: 'Telefonie' }).click();
      await page.waitForSelector('#telsub');
      await page.screenshot({ path: `${screenshotsPath}/tel-open.png` });

      await page.getByRole('menuitem', { name: 'Eigene Rufnummern' }).click();
      await page.waitForSelector('#uiViewFonNumTable');
      await page.screenshot({ path: `${screenshotsPath}/my-numbers.png` });

      await page.getByRole('link', { name: 'Sprachübertragung' }).click();
      await page.waitForSelector('#uiOldCalls');
      await page.screenshot({ path: `${screenshotsPath}/quality-list.png` });

      console.log(`Navigated to quality tab`);
    } catch (error) {
      throw new Error('Could not open the quality tab', { cause: error });
    }

    // step 5 - extract values as strings
    try {
      const callListTableRowContent = await page.evaluate(() => {
        const rows = Array.from(document.querySelectorAll('#uiListOfAllCalls tr'));

        const dateTimeCodecsList = rows.flatMap((row) => {
          if (row.firstElementChild === null || row.firstElementChild.hasAttribute('colspan')) {
            return [];
          }

          const { 0: dateTimeElement, 2: codecsElement } = row.children;
          const codecs = Array.from(codecsElement.children).filter((element) =>
            element.classList.contains('LedDesc'),
          );

          if (codecs.length !== 2) {
            throw new Error('codecTextElements length mismatch');
          }

          const dateTimeTextWithoutCallDuration = dateTimeElement.textContent;
          const [codecSend, codecReceive] = codecs;

          return [
            {
              dateTime: dateTimeTextWithoutCallDuration,
              codecs: {
                send: codecSend?.textContent,
                receive: codecReceive?.textContent,
              },
            } satisfies ScrapedCall,
          ];
        });

        return dateTimeCodecsList;
      });

      console.log(`Extracted ${callListTableRowContent.length} entries`);

      return scrapedCallListSchema.parse(callListTableRowContent);
    } catch (error) {
      throw new Error('Could not read the call list', { cause: error });
    }
  } finally {
    // step 6 - cleanup
    await browser.close();
  }
}
