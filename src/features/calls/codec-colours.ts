import type { Codec } from '#features/calls/call-list.schema';
import { vars } from '#styles/theme.css';

export const codecColours = {
  'G.711': vars.colour.berryBoost,
  'G.722': vars.colour.fusionRed,
  'G.726': vars.colour.cheese,
  'G.729': vars.colour.maniacMansion,
  Unknown: vars.colour.purpleCorallite,
} as const satisfies Record<Codec, string>;
