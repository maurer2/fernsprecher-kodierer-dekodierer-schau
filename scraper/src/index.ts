import dotenv from 'dotenv';

import scrapePage from './scrape.ts';
import parsePageData from './parse.ts';
import dumpJSON from './dump.ts';

dotenv.config({ quiet: true });

(async () => {
  const password = process.env.PASSWORD;
  const url = process.env.URL;

  if (!password || !url) {
    process.exit(1);
  }

  try {
    const pageDataStringified = await scrapePage(url, password);

    const parsedValues = await parsePageData(pageDataStringified);
    if (parsedValues instanceof Error) {
      throw new Error(parsedValues.message);
    }

    const dumpedJSON = await dumpJSON(parsedValues, 'scraped-entries.json');
    if (dumpedJSON instanceof Error) {
      throw new Error(dumpedJSON.message);
    }

    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
})();
