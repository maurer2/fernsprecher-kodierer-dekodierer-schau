import { useSuspenseQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';

import { callDatesQueryOptions } from '#features/calls/callList.functions';

export function CallDates() {
  const { data: dates } = useSuspenseQuery(callDatesQueryOptions);

  return (
    <ul>
      {dates.map((date) => (
        <li key={date}>
          <Link
            to="/$date"
            params={{ date }}
          >
            <time dateTime={date}>{date}</time>
          </Link>
        </li>
      ))}
    </ul>
  );
}
