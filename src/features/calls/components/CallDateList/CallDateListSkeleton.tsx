import { visuallyHidden } from '#styles/helpers.css';
import { placeholder } from '#styles/skeleton.css';

import * as styles from './CallDateList.css';

const placeholderElements = Array.from({ length: 50 }, (_, index) => index);

export function CallDateListSkeleton() {
  return (
    <>
      <p className={visuallyHidden}>Loading days</p>
      <ul
        className={styles.list}
        aria-hidden="true"
      >
        {placeholderElements.map((placeholderElement) => (
          <li
            key={placeholderElement}
            className={styles.listEntry}
          >
            <div className={styles.link}>
              <span className={placeholder}>0000-00-00</span>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
