import { style } from '@vanilla-extract/css';

export const section = style({
  '@layer': {
    components: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '3rem',
      alignItems: 'center',
    },
  },
});

export const table = style({
  '@layer': {
    components: {
      // https://www.joren.co/flex-grow-9999-hack/
      flexGrow: 9999,
    },
  },
});

export const chart = style({
  '@layer': {
    components: {
      flexGrow: 1, // only noticeable once wrapped
    },
  },
});
