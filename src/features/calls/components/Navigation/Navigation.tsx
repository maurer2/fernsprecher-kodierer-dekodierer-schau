import { Suspense } from 'react';
import { Link, useParams } from '@tanstack/react-router';

import { CallDateControls } from '#features/calls/components/CallDateControls/CallDateControls';
import { CallDateControlsSkeleton } from '#features/calls/components/CallDateControls/CallDateControlsSkeleton';
import { CallDateList } from '#features/calls/components/CallDateList/CallDateList';
import { CallDateListSkeleton } from '#features/calls/components/CallDateList/CallDateListSkeleton';

import * as styles from './Navigation.css';

export function Navigation() {
  const activeDate = useParams({
    from: '/(day)/$date',
    shouldThrow: false, // still render nav if there is no date param like on '/'
    select: ({ date }) => date,
  });

  return (
    <nav
      className={styles.navigation}
      aria-label="Days with calls"
    >
      <div className={styles.home}>
        <Link
          to="/"
          className={styles.link}
        >
          Home
        </Link>
      </div>
      <div className={styles.list}>
        <Suspense fallback={<CallDateListSkeleton />}>
          <CallDateList activeDate={activeDate} />
        </Suspense>
      </div>
      <div className={styles.controls}>
        <Suspense fallback={<CallDateControlsSkeleton />}>
          <CallDateControls activeDate={activeDate} />
        </Suspense>
      </div>
    </nav>
  );
}
