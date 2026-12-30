import { style } from '@vanilla-extract/css';

export const navigation = style({
  '@layer': {
    components: {
      position: 'sticky',
      display: 'grid',
      gridTemplateColumns:
        '[full-start home-start] max-content [home-end list-start] minmax(0, 1fr) [list-end controls-start] max-content [controls-end full-end]',
      gap: '1rem',
      insetBlockStart: 0,
      alignItems: 'baseline',
      borderBlockEnd: '1px solid GrayText',
      background: 'Canvas',
    },
  },
});

export const home = style({
  '@layer': {
    components: {
      gridArea: 'home',
    },
  },
});

export const list = style({
  '@layer': {
    components: {
      gridArea: 'list',
      overflow: 'auto',
    },
  },
});

export const controls = style({
  '@layer': {
    components: {
      gridArea: 'controls',
    },
  },
});
