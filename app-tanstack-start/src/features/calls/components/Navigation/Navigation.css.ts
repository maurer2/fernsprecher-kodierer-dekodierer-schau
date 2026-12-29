import { style } from '@vanilla-extract/css';

export const navigation = style({
  '@layer': {
    components: {
      position: 'sticky',
      insetBlockStart: 0,
      overflowX: 'auto',
      borderBlockEnd: '1px solid GrayText',
      background: 'Canvas',
    },
  },
});
