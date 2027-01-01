import dotenv from 'dotenv';

import dumpJSON from './dump.ts';
import scrapePage from './scrape.ts';

dotenv.config({ quiet: true });

(async () => {
  const password = process.env.PASSWORD;
  const url = process.env.URL;

  if (!password || !url) {
    console.error('Password or URL missing');
    process.exit(1);
  }

  try {
    const scrapedCalls = await scrapePage(url, password);
    await dumpJSON(scrapedCalls, 'scraped-calls.json', 'dist/json');

    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
})();
