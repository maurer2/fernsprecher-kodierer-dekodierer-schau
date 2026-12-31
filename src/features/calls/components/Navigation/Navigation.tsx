import { Suspense } from 'react';
import { Link } from '@tanstack/react-router';

import { CallDateControls } from '#features/calls/components/CallDateControls/CallDateControls';
import { CallDateControlsSkeleton } from '#features/calls/components/CallDateControls/CallDateControlsSkeleton';
import { CallDateList } from '#features/calls/components/CallDateList/CallDateList';
import { CallDateListSkeleton } from '#features/calls/components/CallDateList/CallDateListSkeleton';

import * as styles from './Navigation.css';

export function Navigation() {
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
          <CallDateList />
        </Suspense>
      </div>
      <div className={styles.controls}>
        <Suspense fallback={<CallDateControlsSkeleton />}>
          <CallDateControls />
        </Suspense>
      </div>
    </nav>
  );
}
