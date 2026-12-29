import { Suspense } from 'react';
import { createFileRoute, notFound } from '@tanstack/react-router';
import * as z from 'zod';

import { CallList } from '#features/calls/components/CallList/CallList';

const dateParamSchema = z.iso.date(); // YYYY-MM-DD

export const Route = createFileRoute('/(day)/$date')({
  beforeLoad: ({ params }) => {
    if (!dateParamSchema.validate(params.date)) {
      throw notFound();
    }
  },
  component: Day,
});

function Day() {
  const { date } = Route.useParams();

  return (
    <>
      <h2>
        Calls for day <time dateTime={date}>{date}</time>
      </h2>
      <Suspense fallback={<p>Loading calls</p>}>
        <CallList date={date} />
      </Suspense>
    </>
  );
}
