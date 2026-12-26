import type { z } from 'zod';
import type { callListSchema } from '../schema/callList.ts';

export type CallListSchemaStringified = {
  dateTime: string | null;
  codecs: {
    send: string | null;
    receive: string | null;
  };
}[]

export type CallListSchema = z.infer<typeof callListSchema>;
