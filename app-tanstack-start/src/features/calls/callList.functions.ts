import { queryOptions } from '@tanstack/react-query';
import { createServerFn } from '@tanstack/react-start';
import { setTimeout as setTimeoutAsync } from 'node:timers/promises';
import * as z from 'zod';

import calls from '#data/dummy.json';

import { callListSchema, type CallList } from './callList.schema';

// todo: wire up playwright
const getCalls = createServerFn({ method: 'GET' }).handler(
  async (): Promise<Map<string, CallList>> => {
    await setTimeoutAsync(2000);

    const result = callListSchema.safeParse(calls);

    if (!result.success) {
      console.error(z.prettifyError(result.error));

      throw new Error('Call list has an invalid format', { cause: result.error });
    }

    const sortedCalls = result.data.toSorted((a, b) => a.dateTime.localeCompare(b.dateTime));

    return Map.groupBy(sortedCalls, ({ dateTime }) => dateTime.slice(0, 10)); // YYYY-MM-DD
  },
);

export const callsByDateQueryOptions = queryOptions({
  queryKey: ['callsByDate'],
  queryFn: () => getCalls(),
});

export const callsForDayQueryOptions = (date: string) =>
  queryOptions({
    queryKey: callsByDateQueryOptions.queryKey,
    queryFn: callsByDateQueryOptions.queryFn,
    select: (callsByDate) => callsByDate.get(date) ?? [],
  });

export const callDatesQueryOptions = queryOptions({
  queryKey: callsByDateQueryOptions.queryKey,
  queryFn: callsByDateQueryOptions.queryFn,
  select: (callsByDate) => [...callsByDate.keys()],
});
