import { placeholder } from '#styles/skeleton.css';

import * as styles from './CallDatesControls.css';

export function CallDatesControlsSkeleton() {
  return (
    <div
      className={styles.links}
      aria-hidden="true"
    >
      <span className={placeholder}>Previous day</span>
      <span className={placeholder}>Next day</span>
    </div>
  );
}
