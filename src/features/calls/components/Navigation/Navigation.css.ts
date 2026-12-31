import { style } from '@vanilla-extract/css';

import { vars } from '#styles/theme.css';

export const navigation = style({
  '@layer': {
    components: {
      position: 'sticky',
      display: 'grid',
      gridTemplateColumns:
        '[full-start home-start] max-content [home-end list-start] minmax(0, 1fr) [list-end controls-start] max-content [controls-end full-end]',
      insetBlockStart: 0,
      background: vars.colour.maniacMansion,
    },
  },
});

export const home = style({
  '@layer': {
    components: {
      gridArea: 'home',
      borderInlineEnd: `1px solid ${vars.colour.white}`,
    },
  },
});

export const list = style({
  '@layer': {
    components: {
      gridArea: 'list',
      overflowX: 'auto',
      overflowY: 'clip',
      overscrollBehaviorX: 'contain',
      scrollbarColor: `${vars.colour.maniacMansion} ${vars.colour.cheese}`,
      scrollbarWidth: 'thin',
    },
  },
});

export const controls = style({
  '@layer': {
    components: {
      gridArea: 'controls',
      borderInlineStart: `1px solid ${vars.colour.white}`,
    },
  },
});

export const link = style({
  '@layer': {
    components: {
      display: 'block',
      paddingBlock: '0.75rem',
      paddingInline: '1rem',
      minInlineSize: 'max-content', // prevent word-wrap
      blockSize: ['100%', 'stretch'],
      background: vars.colour.purpleCorallite,
      color: vars.colour.white,
      textDecoration: 'none',

      selectors: {
        '&:hover': {
          background: vars.colour.white,
          color: vars.colour.maniacMansion,
        },
        // inset, as the list would clip an outline outside of the link
        '&:focus-visible': {
          outline: '2px solid currentColor',
          outlineOffset: '-0.25rem',
        },
      },
    },
  },
});
