import { style, styleVariants } from '@vanilla-extract/css';

const thickness = '0.1em';
const chevronBase = style({
  '@layer': {
    components: {
      display: 'block',
      inlineSize: '0.5em',
      blockSize: '0.75em',
      background: 'currentColor',
      clipPath: `shape(
        from 0% 0%,
        hline to ${thickness},
        line to 100% 50%,
        line to ${thickness} 100%,
        hline to 0%,
        line to calc(100% - ${thickness}) 50%,
        close
      )`,

      '@media': {
        '(forced-colors: active)': {
          background: 'CanvasText',
          forcedColorAdjust: 'none',
        },
      },
    },
  },
});

export const chevron = styleVariants({
  left: [
    chevronBase,
    {
      '@layer': {
        components: { rotate: '180deg' },
      },
    },
  ],
  right: [chevronBase],
});
