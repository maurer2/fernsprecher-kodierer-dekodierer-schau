import { queryOptions } from '@tanstack/react-query';
import { createServerFn } from '@tanstack/react-start';
import { setTimeout as setTimeoutAsync } from 'node:timers/promises';
import * as z from 'zod';

import calls from '#data/dummy.json';

import { callListSchema, type CallList } from './callList.schema';

// todo: wire up playwright
const getCalls = createServerFn({ method: 'GET' }).handler(async (): Promise<CallList> => {
  await setTimeoutAsync(2000);

  const result = callListSchema.safeParse(calls);

  if (!result.success) {
    console.error(z.prettifyError(result.error));

    throw new Error('Call list has an invalid format', { cause: result.error });
  }

  return result.data;
});

export const callListQueryOptions = queryOptions({
  queryKey: ['callList'],
  queryFn: () => getCalls(),
});

export const callsForDayQueryOptions = (_date: string) =>
  queryOptions({
    queryKey: callListQueryOptions.queryKey,
    queryFn: () => getCalls(),
    select: (callList) => callList, // todo: filter logic
  });
