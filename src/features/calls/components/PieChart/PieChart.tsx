import type { CSSProperties } from 'react';

import { codecColours } from '#features/calls/codec-colours';
import type { CodecStatistics } from '#features/calls/codec-statistics';
import { visuallyHidden } from '#styles/helpers.css';

import * as styles from './PieChart.css';

type PieChartProps = {
  codecStatistics: CodecStatistics[];
};
type ColourGradientSection = `${CSSProperties['color']} ${string}% ${string}%`;

export function PieChart({ codecStatistics }: PieChartProps) {
  const usedCodecs = codecStatistics.filter(([, percentage]) => percentage > 0);
  const gradientSections: ColourGradientSection[] = [];
  let endValue = 0;

  for (const [name, percentage] of usedCodecs) {
    endValue = endValue + percentage;

    // each section starts at 0% and the browser automatically moves it to the end of the previous section
    gradientSections.push(`${codecColours[name]} 0% ${endValue.toFixed(5)}%`);
  }

  const gradientSectionsString = gradientSections.join(', ');

  return (
    <div
      className={styles.pieChart}
      style={{ background: `conic-gradient(${gradientSectionsString})` }}
    >
      <span className={visuallyHidden}>Pie chart</span>
    </div>
  );
}
