import { style } from '@vanilla-extract/css';

export const visuallyHidden = style({
  '@layer': {
    components: {
      clipPath: 'inset(50%)',
      height: '1px',
      overflow: 'hidden',
      position: 'absolute',
      whiteSpace: 'nowrap',
      width: '1px',
    },
  },
});
