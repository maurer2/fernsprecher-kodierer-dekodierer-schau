import { placeholder } from '#styles/skeleton.css';

import * as styles from './CallDateControls.css';

export function CallDateControlsSkeleton() {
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
