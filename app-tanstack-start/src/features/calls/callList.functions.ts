import { queryOptions } from '@tanstack/react-query';
import { createServerFn } from '@tanstack/react-start';
import { setTimeout as setTimeoutAsync } from 'node:timers/promises';
import * as z from 'zod';

import calls from '#data/dummy.json';

import { callListSchema, type CallDetailsMap } from './callList.schema';

// todo: wire up playwright
const getCalls = createServerFn({ method: 'GET' }).handler(async (): Promise<CallDetailsMap> => {
  await setTimeoutAsync(2000);

  const result = callListSchema.safeParse(calls);

  if (!result.success) {
    console.error(z.prettifyError(result.error));

    throw new Error('Call list has an invalid format', { cause: result.error });
  }

  const sortedCalls = result.data.toSorted((a, b) => a.dateTime.localeCompare(b.dateTime));

  return Map.groupBy(sortedCalls, ({ dateTime }) => dateTime.slice(0, 10)); // YYYY-MM-DD
});

export const callDetailsMapQueryOptions = queryOptions({
  queryKey: ['callDetailsMap'],
  queryFn: () => getCalls(),
});

export const callDetailsByDateQueryOptions = (date: string) =>
  queryOptions({
    queryKey: callDetailsMapQueryOptions.queryKey, // date isn't needed in the key, it's only used for filtering in select, not for fetching
    queryFn: callDetailsMapQueryOptions.queryFn,
    select: (callDetailsMap) => callDetailsMap.get(date) ?? [],
  });

export const callDatesQueryOptions = queryOptions({
  queryKey: callDetailsMapQueryOptions.queryKey,
  queryFn: callDetailsMapQueryOptions.queryFn,
  select: (callDetailsMap) => [...callDetailsMap.keys()],
});

// nav controlls
export const nextAndPrevDatesQueryOptions = (date: string | undefined) =>
  queryOptions({
    queryKey: callDetailsMapQueryOptions.queryKey,
    queryFn: callDetailsMapQueryOptions.queryFn,
    select: (callDetailsMap) => {
      if (!date) {
        return {
          previousDate: undefined,
          nextDate: undefined,
        };
      }

      const datesOldestFirst = [...callDetailsMap.keys()];

      return {
        previousDate: datesOldestFirst.findLast((callDate) => callDate < date),
        nextDate: datesOldestFirst.find((callDate) => callDate > date),
      };
    },
  });
