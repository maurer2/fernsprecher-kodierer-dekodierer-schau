import type * as CSS from 'csstype';

import { codecColours } from '#features/calls/codec-colours';
import type { CodecStatistics } from '#features/calls/codec-statistics';
import { visuallyHidden } from '#styles/helpers.css';

import * as styles from './PieChart.css';

type PieChartProps = {
  codecStatistics: CodecStatistics[];
};
type ColourGradientSection = `${CSS.Property.Color} ${string}% ${string}%`;

export function PieChart({ codecStatistics }: PieChartProps) {
  const gradientSections = codecStatistics
    .filter(([, percentage]) => percentage !== 0)
    .reduce(
      (total, current, _, arr) => {
        const isLastSection = current === arr.at(-1);
        const colour = codecColours[current[0]];
        const endValue = isLastSection ? 100 : total.startValue + current[1];

        const section: ColourGradientSection = `${colour} ${total.startValue.toFixed(5)}% ${endValue.toFixed(5)}%`;

        const newTotal = {
          startValue: total.startValue + current[1],
          sections: total.sections.concat(section),
        };

        return newTotal;
      },
      {
        startValue: 0,
        sections: [] as ColourGradientSection[],
      },
    );
  const gradientSectionsString = gradientSections.sections.join(', ');

  return (
    <div
      className={styles.pieChart}
      style={{ background: `conic-gradient(${gradientSectionsString})` }}
    >
      <span className={visuallyHidden}>Pie chart</span>
    </div>
  );
}
