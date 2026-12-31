import { codecSchema, type CallDetails, type Codec } from '#features/calls/call-list.schema';

export type CodecStatistics = [name: Codec, percentage: number, count: number];

export function getStatistics(
  calls: CallDetails[],
  getCodecFromCall: (call: CallDetails) => Codec,
): [number, CodecStatistics[]] {
  const codecCountPerType = new Map<Codec, number>(codecSchema.options.map((name) => [name, 0]));
  for (const call of calls) {
    const codec = getCodecFromCall(call);
    // getOrInsert only really useful here for its more narrow type compared to get as it avoids dealing with 'undefined'
    codecCountPerType.set(codec, codecCountPerType.getOrInsert(codec, 0) + 1);
  }
  const codecCountTotal = calls.length;

  const codecStatistics = [...codecCountPerType].map(([name, count]): CodecStatistics => {
    const percentage = codecCountTotal === 0 ? 0 : (count * 100) / codecCountTotal;

    return [name, percentage, count];
  });

  return [codecCountTotal, codecStatistics] as const;
}
