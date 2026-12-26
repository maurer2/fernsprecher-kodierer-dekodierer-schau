import { promises as fs2 } from 'node:fs';

import { callListSchema } from '../schema/callList.ts';
import type { CallListSchema } from '../types/scraper.ts';

const filePath = 'dist/json';

export default async function dumpJSON(
  payload: CallListSchema,
  fileName: string
): Promise<string | Error> {
  if (!callListSchema.safeParse(payload).success) {
    console.log(callListSchema.safeParse(payload));
    throw new Error('Invalid format for scraped values');
  }
  console.log('Payload validation successful');

  try {
    let payloadStringified = JSON.stringify(payload, null, 4);

    await fs2.mkdir(filePath, { recursive: true });
    await fs2.writeFile(`${filePath}/${fileName}`, payloadStringified, { flag: 'w' });
    console.log(`${payload.length} entries written to ${fileName}`);

    return payloadStringified;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(error.message);
    }

    throw new Error('An error has occurred');
  }
}
