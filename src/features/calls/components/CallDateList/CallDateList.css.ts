import { style } from '@vanilla-extract/css';

import { link as navigationLink } from '#features/calls/components/Navigation/Navigation.css';
import { vars } from '#styles/theme.css';

export const list = style({
  '@layer': {
    components: {
      display: 'flex',
      margin: 0,
      padding: 0,
      columnRule: `1px solid ${vars.colour.white}`,
      gap: '1px',
      listStyleType: '""', // Safari
    },
  },
});

export const listEntry = style({
  '@layer': {
    components: {},
  },
});

export const link = style([
  navigationLink,
  {
    '@layer': {
      components: {
        fontVariantNumeric: 'tabular-nums',

        selectors: {
          '&[aria-current="page"]': {
            // set scroll position on load to current element -> not supported in FF and Safari
            scrollInitialTarget: 'nearest',
            background: vars.colour.maniacMansion,
          },

          '&[aria-current="page"]:hover': {
            background: vars.colour.white,
          },
        },
      },
    },
  },
]);
