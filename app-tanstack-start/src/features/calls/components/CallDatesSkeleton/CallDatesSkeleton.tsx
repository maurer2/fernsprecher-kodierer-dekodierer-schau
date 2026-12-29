import * as callDatesStyles from '#features/calls/components/CallDates/CallDates.css';
import { visuallyHidden } from '#styles/visuallyHidden.css';

import * as styles from './CallDatesSkeleton.css';

const placeholderKeys = Array.from({ length: 50 }, (_, index) => index);

export function CallDatesSkeleton() {
  return (
    <>
      <p className={visuallyHidden}>Loading days</p>
      <ul
        className={callDatesStyles.list}
        aria-hidden="true"
      >
        {placeholderKeys.map((key) => (
          <li
            key={key}
            className={callDatesStyles.link}
          >
            <span className={styles.placeholder}>0000-00-00</span>
          </li>
        ))}
      </ul>
    </>
  );
}
