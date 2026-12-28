import { Suspense } from 'react';
import { noop } from '@tanstack/react-query';
import { createFileRoute, notFound } from '@tanstack/react-router';
import * as z from 'zod';

import { callDetailsByDateQueryOptions } from '#features/calls/callList.functions';
import { CallList } from '#features/calls/components/CallList/CallList';

const dateParamSchema = z.iso.date(); // YYYY-MM-DD

export const Route = createFileRoute('/$date')({
  beforeLoad: ({ params }) => {
    if (!dateParamSchema.validate(params.date)) {
      throw notFound();
    }
  },
  loader: ({ context, params }) => {
    // start the request but don't await it, so that the non suspense part of the page is shown while the request is pending
    context.queryClient
      .query({ ...callDetailsByDateQueryOptions(params.date), staleTime: 'static' })
      .catch(noop);
  },
  component: Day,
});

function Day() {
  const { date } = Route.useParams();

  return (
    <main>
      <h2>
        Calls for <time dateTime={date}>{date}</time>
      </h2>
      <Suspense fallback={<p>Loading calls</p>}>
        <CallList date={date} />
      </Suspense>
    </main>
  );
}
