import { useSuspenseQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';

import { callDatesQueryOptions } from '#features/calls/call-list.functions';

import * as styles from './CallDateList.css';

export function CallDateList() {
  const { data: dates } = useSuspenseQuery(callDatesQueryOptions);

  return (
    <ul className={styles.list}>
      {dates.map((date) => (
        <li
          key={date}
          className={styles.listEntry}
        >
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
