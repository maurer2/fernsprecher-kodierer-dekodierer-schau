import { style } from '@vanilla-extract/css';

export const list = style({
  '@layer': {
    components: {
      display: 'flex',
      margin: 0,
      padding: 0,
      listStyleType: '""', // Safari
    },
  },
});

export const link = style({
  '@layer': {
    components: {
      display: 'block',
      paddingBlock: '0.75rem',
      paddingInline: '1rem',
      minInlineSize: 'max-content',
      fontVariantNumeric: 'tabular-nums',

      selectors: {
        '&[aria-current="page"]': {
          background: 'CanvasText',
          color: 'Canvas',
        },
      },
    },
  },
});
