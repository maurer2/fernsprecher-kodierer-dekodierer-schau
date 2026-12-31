import { style } from '@vanilla-extract/css';

export const section = style({
  '@layer': {
    components: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
      gap: '1rem',
    },
  },
});
