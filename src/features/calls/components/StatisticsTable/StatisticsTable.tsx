import type { CodecStatistics } from '#features/calls/codec-statistics';
import { visuallyHidden } from '#styles/helpers.css';

import * as styles from './StatisticsTable.css';

type StatisticsTableProps = {
  codecStatistics: CodecStatistics[];
};
type DigitsCounts = {
  percentage: number[];
  count: number[];
};

export function StatisticsTable({ codecStatistics }: StatisticsTableProps) {
  // todo: simplify
  const numberOfDigits: DigitsCounts = codecStatistics.reduce(
    (total, current) => {
      const countDigits = current[2].toString().length;
      total.count = total.count.concat(countDigits);

      return total;
    },
    {
      percentage: [] as DigitsCounts['percentage'],
      count: [] as DigitsCounts['count'],
    },
  );
  const numberOfEntriesTotal = codecStatistics.reduce((total, current) => total + current[2], 0);
  const numberOfDigitsForCount = Math.max(...numberOfDigits.count);

  return (
    <table className={styles.table}>
      <thead className={styles.ignoredTableElement}>
        <tr className={styles.ignoredTableElement}>
          <th
            scope="col"
            className={styles.cellHead}
          >
            Name
          </th>
          <th
            scope="col"
            className={styles.cellHead}
          >
            Percentage
          </th>
          <th
            scope="col"
            className={styles.cellHead}
          >
            Count
          </th>
          <th
            scope="col"
            className={styles.cellHead}
          >
            Colour
          </th>
        </tr>
      </thead>
      <tbody className={styles.ignoredTableElement}>
        {codecStatistics.map(([name, percentage, count]) => (
          <tr
            key={name}
            className={styles.ignoredTableElement}
          >
            <td className={styles.cell}>{name}</td>
            <td className={styles.cell}>{percentage.toFixed(2)}%</td>
            <td className={styles.cell}>{String(count).padStart(numberOfDigitsForCount, '0')}</td>
            <td className={styles.cell}>
              <span
                aria-hidden="true"
                className={styles.colourIndicator[name]}
              />
              <span className={visuallyHidden}>{name}</span>
            </td>
          </tr>
        ))}
      </tbody>
      <tfoot className={styles.ignoredTableElement}>
        <tr className={styles.ignoredTableElement}>
          <td
            colSpan={2}
            className={styles.cellFoot}
          >
            Total
          </td>
          <td className={styles.cellFoot}>{numberOfEntriesTotal}</td>
        </tr>
      </tfoot>
    </table>
  );
}
