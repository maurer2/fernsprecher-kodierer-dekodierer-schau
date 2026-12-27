import { createServerFn } from '@tanstack/react-start';
import * as z from 'zod';

import calls from '#data/dummy.json';
import { callListSchema, type CallList } from '#schema/callList/callList.schema';

// todo: wire up playwright
export const getCalls = createServerFn({ method: 'GET' }).handler((): CallList => {
  const result = callListSchema.safeParse(calls);

  if (!result.success) {
    console.error(z.prettifyError(result.error));

    throw new Error('Call list has an invalid format', { cause: result.error });
  }

  return result.data;
});
