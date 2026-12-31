import { useSuspenseQuery } from '@tanstack/react-query';
import { Navigate, createFileRoute } from '@tanstack/react-router';

import { callDatesQueryOptions } from '#features/calls/call-list.functions';

export const Route = createFileRoute('/')({
  component: Home,
  pendingComponent: () => <p>Skeleton Home</p>,
});

function Home() {
  const { data: datesOldestFirst } = useSuspenseQuery(callDatesQueryOptions);
  const latestDate = datesOldestFirst.at(-1);

  if (!latestDate) {
    return <p>No calls</p>;
  }

  return (
    <Navigate
      to="/$date"
      params={{ date: latestDate }}
      replace
    />
  );
}
