import type { ReactNode } from 'react';
import { useSuspenseQuery } from '@tanstack/react-query';
import { Link, useParams } from '@tanstack/react-router';

import { nextAndPrevDatesQueryOptions } from '#features/calls/callList.functions';

import * as styles from './CallDatesControls.css';

type CallDatesControlLinkProps = {
  date: string | undefined;
  children: ReactNode;
};

function CallDatesControlLink({ date, children }: CallDatesControlLinkProps) {
  return (
    <Link
      to="/$date"
      // ' ' would point to home and set aria-current="page" incorrectly
      params={{ date: date ?? 'does-not-exist' }}
      disabled={!date} // adds role link, aria-disabled and removes href
      className={styles.link}
    >
      {children}
    </Link>
  );
}

export function CallDatesControls() {
  const activeDate = useParams({
    from: '/(day)/$date',
    shouldThrow: false, // still render nav if there is no date param like on '/'
    select: ({ date }) => date,
  });

  const {
    data: { previousDate, nextDate },
  } = useSuspenseQuery(nextAndPrevDatesQueryOptions(activeDate));

  return (
    <div className={styles.links}>
      <CallDatesControlLink date={previousDate}>Previous day</CallDatesControlLink>
      <CallDatesControlLink date={nextDate}>Next day</CallDatesControlLink>
    </div>
  );
}
