import * as z from 'zod';

const codecSchema = z.enum(['G.711', 'G.722', 'G.726', 'G.729']);

const callDetailsSchema = z.strictObject({
  dateTime: z.iso.datetime({ local: true }), // without timezone
  codecs: z.strictObject({
    send: codecSchema.nullable(),
    receive: codecSchema.nullable(),
  }),
});
const callListUncompiledSchema = z.array(callDetailsSchema);

export const callListSchema = z.compile(callListUncompiledSchema);

export type CallDetails = z.output<typeof callDetailsSchema>;
export type CallDetailsMap = Map<string, CallDetails[]>; // key: YYYY-MM-DD
