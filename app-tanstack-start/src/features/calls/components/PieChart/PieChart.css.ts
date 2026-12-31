import { style } from '@vanilla-extract/css';

export const pieChart = style({
  '@layer': {
    components: {
      inlineSize: '250px',
      maxInlineSize: '100%',
      aspectRatio: '1',
      margin: 'auto',
      borderRadius: '50%',
    },
  },
});
