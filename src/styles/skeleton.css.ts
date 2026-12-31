import { keyframes, style } from '@vanilla-extract/css';

const pulse = keyframes({
  '50%': { opacity: 0.5 },
});

export const placeholder = style({
  '@layer': {
    components: {
      background: 'color-mix(in oklch, CanvasText 15%, transparent)',
      color: 'transparent',

      '@media': {
        '(prefers-reduced-motion: no-preference)': {
          animation: `${pulse} 2s cubic-bezier(0.4, 0, 0.6, 1) infinite`, // tailwind
        },
      },
    },
  },
});
