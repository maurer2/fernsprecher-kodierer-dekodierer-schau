import * as z from 'zod';

export const codecSchema = z.enum(['G.711', 'G.722', 'G.726', 'G.729', 'Unknown']);

const callDetailsSchema = z.strictObject({
  dateTime: z.iso.datetime({ local: true }), // without timezone
  codecs: z.strictObject({
    send: codecSchema,
    receive: codecSchema,
  }),
});
const callListUncompiledSchema = z.array(callDetailsSchema);
export const callListSchema = z.compile(callListUncompiledSchema);

export type Codec = z.output<typeof codecSchema>;

export type CallDetails = z.output<typeof callDetailsSchema>;
export type CallDetailsMap = Map<string, CallDetails[]>; // key: YYYY-MM-DD
