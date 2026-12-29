import { useSuspenseQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';

import { callDatesQueryOptions } from '#features/calls/callList.functions';

import * as styles from './CallDates.css';

export function CallDates() {
  const { data: dates } = useSuspenseQuery(callDatesQueryOptions);

  return (
    <ul className={styles.list}>
      {dates.map((date) => (
        <li key={date}>
          <Link
            to="/$date"
            params={{ date }}
            className={styles.link}
          >
            <time dateTime={date}>{date}</time>
          </Link>
        </li>
      ))}
    </ul>
  );
}
