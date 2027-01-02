import { createRegExp, digit, oneOrMore, whitespace } from 'magic-regexp';
import * as z from 'zod';

import type { Codec } from '#shared/call-list.schema.ts';

const codecMapping = new Map<string, Codec>([
  ['G.711', 'G.711'],
  ['G.722-HD', 'G.722'], // box shows G.722 as G.722-HD
  ['G.726', 'G.726'],
  ['G.729', 'G.729'],
  ['', 'Unknown'], // codec cell empty
  // other text becomes "Unknown" later as fallback
]);
// "01.01.2027 18:30 0:05:00 (877 ms)" -> last two parts get ignored
const dateTimeRegex = createRegExp(
  oneOrMore(digit).groupedAs('day'),
  '.',
  oneOrMore(digit).groupedAs('month'),
  '.',
  digit.times(4).groupedAs('year'),
  oneOrMore(whitespace),
  oneOrMore(digit).groupedAs('hour'),
  ':',
  digit.times(2).groupedAs('minute'),
);

const codecTextSchema = z
  .string()
  // todo: handle multiple values per call when codec changes mid call instead of marking it down as "Unknown"
  .transform((codecText) => codecMapping.get(codecText) ?? 'Unknown');

const dateTimeTextSchema = z.string().transform((dateTimeText, context) => {
  const [_, day, month, year, hour, minute] = (dateTimeRegex.exec(dateTimeText) ?? []).map(Number);

  try {
    const dateTime = Temporal.PlainDateTime.from(
      { day, month, year, hour, minute },
      { overflow: 'reject' }, // throw on invalid dates
    );

    return dateTime.toString(); // YYYY-MM-DDTHH:mm:ss without timezone
  } catch {
    context.addIssue({ code: 'custom', message: `Error parsing "${dateTimeText}"` });

    return z.NEVER;
  }
});

const scrapedCallSchema = z.strictObject({
  dateTime: dateTimeTextSchema,
  codecs: z.strictObject({
    send: codecTextSchema,
    receive: codecTextSchema,
  }),
});
export const scrapedCallListSchema = z.array(scrapedCallSchema);

export type ScrapedCall = z.input<typeof scrapedCallSchema>; // before transforms
