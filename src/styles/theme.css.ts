import { createGlobalTheme } from '@vanilla-extract/css';

export const vars = createGlobalTheme(':root', {
  '@layer': 'base', // layer order is set in routes/__root.tsx in head
  colour: {
    maniacMansion: 'oklch(34.81% 0.0756 236.65)',
    purpleCorallite: 'oklch(46.74% 0.097 288.06)',
    berryBoost: 'oklch(58.97% 0.1565 346.36)',
    fusionRed: 'oklch(69.99% 0.1909 24.11)',
    cheese: 'oklch(79.45% 0.1709 71.19)',
    black: 'oklch(0% 0 0)',
    white: 'oklch(100% 0 0)',
    gray: 'oklch(81.72% 0 0)',
  },
  width: {
    content: '100ch',
    pieChart: '20ch',
  },
});
