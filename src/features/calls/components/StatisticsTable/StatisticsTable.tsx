import type { CodecStatistics } from '#features/calls/codec-statistics';
import { visuallyHidden } from '#styles/helpers.css';

import * as styles from './StatisticsTable.css';

type StatisticsTableProps = {
  codecStatistics: CodecStatistics[];
  numberOfCodecs: number;
};

export function StatisticsTable({ codecStatistics, numberOfCodecs }: StatisticsTableProps) {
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
            <td className={styles.cellNumeric}>{percentage.toFixed(2)}%</td>
            <td className={styles.cellNumeric}>{count}</td>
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
          <td className={styles.cellFoot}>{numberOfCodecs}</td>
        </tr>
      </tfoot>
    </table>
  );
}
