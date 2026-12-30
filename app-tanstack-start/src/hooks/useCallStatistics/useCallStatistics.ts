import { codecSchema, type Codec } from '#features/calls/callList.schema';

export const codecDefault = codecSchema.enum.Unknown;

// todo: rename to CodecStatistics everywehre
export type CodecsStatistics = [name: Codec, percentage: number, count: number][];
type CodecStatistics = CodecsStatistics;

export default function useCallStatistics(codecs: Codec[]): readonly [number, CodecStatistics] {
  const codecCountTotal = codecs.length;
  const codecCountPerCodec = new Map<Codec, number>(codecSchema.options.map((name) => [name, 0]));
  for (const codec of codecs) {
    // getOrInsert only really useful here for its more narrow type compared to get as it avoids dealing with 'undefined'
    codecCountPerCodec.set(codec, codecCountPerCodec.getOrInsert(codec, 0) + 1);
  }

  const codecStatistics = [...codecCountPerCodec].map(([name, count]): CodecStatistics[number] => {
    const percentage = codecCountTotal === 0 ? 0 : (count * 100) / codecCountTotal;

    return [name, percentage, count];
  });

  return [codecCountTotal, codecStatistics] as const;
}
