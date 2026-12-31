import { style } from '@vanilla-extract/css';

import { vars } from '#styles/theme.css';

export const links = style({
  '@layer': {
    components: {
      display: 'flex',
      blockSize: ['100%', 'stretch'],
      columnRule: `1px solid ${vars.colour.white}`,
      gap: '1px',
    },
  },
});

export const link = style({
  '@layer': {
    components: {
      paddingInline: '2rem',
      alignContent: 'center',
      background: vars.colour.berryBoost,
      color: vars.colour.white,
      fontSize: '1.5rem',
      lineHeight: 1,
      textDecoration: 'none',

      // todo: container queries for smaller buttons

      selectors: {
        '&:not([aria-disabled="true"]):hover': {
          background: vars.colour.white,
          color: vars.colour.berryBoost,
        },
        '&:focus-visible': {
          outline: '2px solid currentColor',
          outlineOffset: '-0.25rem',
        },
        '&[aria-disabled="true"]': {
          cursor: 'not-allowed',
          filter: 'brightness(0.5)',
        },
      },
    },
  },
});
