import { style } from '@vanilla-extract/css';

import { vars } from '#styles/theme.css';

export const pieChart = style({
  '@layer': {
    components: {
      inlineSize: vars.width.pieChart,
      maxInlineSize: '100%',
      margin: 'auto',
      aspectRatio: '1',
      borderRadius: '50%',
    },
  },
});
