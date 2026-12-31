import { style, styleVariants } from '@vanilla-extract/css';

import { codecColours } from '#features/calls/codec-colours';
import { vars } from '#styles/theme.css';

const border = `1px solid ${vars.colour.gray}`;

export const table = style({
  '@layer': {
    components: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr min-content min-content',
      alignSelf: 'start',
      borderBlockStart: border,
      borderInlineEnd: border,
    },
  },
});

// rows and row groups, so that the cells are placed directly on the table grid
export const ignoredTableElement = style({
  '@layer': {
    components: {
      display: 'contents',
    },
  },
});

export const cell = style({
  '@layer': {
    components: {
      padding: '0.5rem',
      borderInlineStart: border,
      borderBlockEnd: border,
    },
  },
});

export const cellNumeric = style([
  cell,
  {
    '@layer': {
      components: {
        textAlign: 'end',
        fontVariantNumeric: 'tabular-nums',
      },
    },
  },
]);

export const cellHead = style([
  cell,
  {
    '@layer': {
      components: {
        background: vars.colour.purpleCorallite,
        color: vars.colour.white,
        textAlign: 'start',
      },
    },
  },
]);

export const cellFoot = style([
  cellNumeric,
  {
    '@layer': {
      components: {
        gridColumn: 'span 2',
        fontWeight: 'bold',
      },
    },
  },
]);

const colourIndicatorBase = style({
  '@layer': {
    components: {
      display: 'block',
      inlineSize: 'min-content',
      marginInline: 'auto',

      '::before': {
        content: '\u25A0', // black square
      },
    },
  },
});

// lookup color table for colour by codec
export const colourIndicator = styleVariants(codecColours, (colour) => [
  colourIndicatorBase,
  { '@layer': { components: { color: colour } } },
]);
