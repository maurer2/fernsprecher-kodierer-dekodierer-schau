import { useSuspenseQuery } from '@tanstack/react-query';
import { Link, useParams } from '@tanstack/react-router';

import { nextAndPrevDatesQueryOptions } from '#features/calls/call-list.functions';

import * as styles from './CallDateControls.css';

type CallDateControlLinkProps = {
  date: string | undefined;
  icon: string;
  label: string;
};

function CallDateControlLink({ date, icon, label }: CallDateControlLinkProps) {
  return (
    <Link
      to="/$date"
      // ' ' would point to home and set aria-current="page" incorrectly
      params={{ date: date ?? 'does-not-exist' }}
      disabled={!date} // adds role link, aria-disabled and removes href
      className={styles.link}
      aria-label={label}
    >
      <span aria-hidden="true">{icon}</span>
    </Link>
  );
}

export function CallDateControls() {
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
      <CallDateControlLink
        date={previousDate}
        icon="‹"
        label="Previous day"
      />
      <CallDateControlLink
        date={nextDate}
        icon="›"
        label="Next day"
      />
    </div>
  );
}
