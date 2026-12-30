import { Suspense } from 'react';
import { Link } from '@tanstack/react-router';

import { CallDates } from '#features/calls/components/CallDates/CallDates';
import { CallDatesSkeleton } from '#features/calls/components/CallDates/CallDatesSkeleton';
import { CallDatesControls } from '#features/calls/components/CallDatesControls/CallDatesControls';
import { CallDatesControlsSkeleton } from '#features/calls/components/CallDatesControls/CallDatesControlsSkeleton';

import * as styles from './Navigation.css';

export function Navigation() {
  return (
    <nav
      className={styles.navigation}
      aria-label="Days with calls"
    >
      <div className={styles.home}>
        <Link to="/">Home</Link>
      </div>
      <div className={styles.list}>
        <Suspense
          fallback={
            <>
              <CallDatesSkeleton />
            </>
          }
        >
          <CallDates />
        </Suspense>
      </div>
      <div className={styles.controls}>
        <Suspense
          fallback={
            <>
              <CallDatesControlsSkeleton />
            </>
          }
        >
          <CallDatesControls />
        </Suspense>
      </div>
    </nav>
  );
}
