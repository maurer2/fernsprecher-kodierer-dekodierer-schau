import { placeholder } from '#styles/skeleton.css';

import * as styles from './CallDateControls.css';

export function CallDateControlsSkeleton() {
  return (
    <div
      className={styles.links}
      aria-hidden="true"
    >
      <div className={styles.link}>
        <span className={placeholder}>‹</span>
      </div>
      <div className={styles.link}>
        <span className={placeholder}>›</span>
      </div>
    </div>
  );
}
