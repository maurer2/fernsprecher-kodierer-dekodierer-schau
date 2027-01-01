import { chevron } from '#styles/chevron.css';
import { placeholder } from '#styles/skeleton.css';

import * as styles from './CallDateControls.css';

export function CallDateControlsSkeleton() {
  return (
    <div
      className={styles.links}
      aria-hidden="true"
    >
      <div className={styles.link}>
        <div className={placeholder}>
          <div className={chevron.left} />
        </div>
      </div>
      <div className={styles.link}>
        <div className={placeholder}>
          <div className={chevron.right} />
        </div>
      </div>
    </div>
  );
}
