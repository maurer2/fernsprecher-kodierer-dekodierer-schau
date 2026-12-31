import { style } from '@vanilla-extract/css';

import { vars } from '#styles/theme.css';

export const main = style({
  '@layer': {
    components: {
      marginBlock: '1rem',
      marginInline: 'auto',
      paddingInline: '1.5rem',
      inlineSize: `min(${vars.width.content}, 100%)`,
    },
  },
});
