import { style } from '@vanilla-extract/css';

export const links = style({
  '@layer': {
    components: {
      display: 'flex',
      gap: '1rem',
    },
  },
});

export const link = style({
  '@layer': {
    components: {
      selectors: {
        '&[aria-disabled="true"]': {
          color: 'GrayText',
          cursor: 'not-allowed',
        },
      },
    },
  },
});
