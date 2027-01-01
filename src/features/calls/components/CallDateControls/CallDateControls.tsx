import { useSuspenseQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';

import { nextAndPrevDatesQueryOptions } from '#features/calls/call-list.functions';
import { chevron } from '#styles/chevron.css';

import * as styles from './CallDateControls.css';

type ChevronIcons = keyof typeof chevron;

type CallDateControlLinkProps = {
  date: string | undefined;
  icon: ChevronIcons;
  label: string;
};
type CallDateControlsProps = {
  activeDate: string | undefined; // instead of activeDate? to force setting the prop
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
      <span
        aria-hidden="true"
        className={chevron[icon]}
      />
    </Link>
  );
}

export function CallDateControls({ activeDate }: CallDateControlsProps) {
  const {
    data: { previousDate, nextDate },
  } = useSuspenseQuery(nextAndPrevDatesQueryOptions(activeDate));

  return (
    <div className={styles.links}>
      <CallDateControlLink
        date={previousDate}
        icon="left"
        label="Previous day"
      />
      <CallDateControlLink
        date={nextDate}
        icon="right"
        label="Next day"
      />
    </div>
  );
}
