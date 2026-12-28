import { Suspense } from 'react';
import { noop } from '@tanstack/react-query';
import { createFileRoute } from '@tanstack/react-router';

import { callDatesQueryOptions } from '#features/calls/callList.functions';
import { CallDates } from '#features/calls/components/CallDates/CallDates';

export const Route = createFileRoute('/')({
  loader: ({ context }) => {
    // not awaited, so that the page is shown while the calls are loading
    context.queryClient.query({ ...callDatesQueryOptions, staleTime: 'static' }).catch(noop); // useSuspenseQuery in CallDates reports the error
  },
  component: Home,
});

function Home() {
  return (
    <main>
      <h1>Welcome to TanStack Start</h1>
      <h2>Days with calls</h2>
      <Suspense fallback={<p>Loading days</p>}>
        <CallDates />
      </Suspense>
    </main>
  );
}
