import { useSuspenseQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';

import { callDatesQueryOptions } from '#features/calls/call-list.functions';

import * as styles from './CallDateList.css';

type CallDateListProps = {
  activeDate: string | undefined;
};

function scrollIntoView(element: HTMLAnchorElement) {
  // can't move outside as matchMedia is not available on the server
  const isPreferingReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const currentFrame = requestAnimationFrame(() => {
    element.scrollIntoView({
      inline: 'nearest',
      behavior: isPreferingReducedMotion ? 'instant' : 'smooth',
    });
  });

  return () => {
    cancelAnimationFrame(currentFrame);
  };
}

export function CallDateList({ activeDate }: CallDateListProps) {
  const { data: dates } = useSuspenseQuery(callDatesQueryOptions);

  return (
    <ul className={styles.list}>
      {dates.map((date) => (
        <li
          key={date}
          className={styles.listEntry}
        >
          <Link
            ref={date === activeDate ? scrollIntoView : null}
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
