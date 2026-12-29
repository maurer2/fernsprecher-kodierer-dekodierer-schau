import { Suspense } from 'react';
import { Link } from '@tanstack/react-router';

import { CallDates } from '#features/calls/components/CallDates/CallDates';
import { CallDatesSkeleton } from '#features/calls/components/CallDatesSkeleton/CallDatesSkeleton';

import * as styles from './Navigation.css';

export function Navigation() {
  return (
    <nav
      className={styles.navigation}
      aria-label="Days with calls"
    >
      <Link to="/">Home</Link>
      <Suspense fallback={<CallDatesSkeleton />}>
        <CallDates />
      </Suspense>
    </nav>
  );
}
