import { useSuspenseQuery } from '@tanstack/react-query';

import { callDetailsByDateQueryOptions } from '#features/calls/callList.functions';
import { codecSchema, type CallDetails, type Codec } from '#features/calls/callList.schema';

type CallListProps = {
  date: string;
};
type CodecStatistics = [name: Codec, percentage: number, count: number][];

function getCallStatistics(
  calls: CallDetails[],
  getCodecFromCall: (call: CallDetails) => Codec,
): [number, CodecStatistics] {
  const codecCountPerType = new Map<Codec, number>(codecSchema.options.map((name) => [name, 0]));
  for (const call of calls) {
    const codec = getCodecFromCall(call);
    // getOrInsert only really useful here for its more narrow type compared to get as it avoids dealing with 'undefined'
    codecCountPerType.set(codec, codecCountPerType.getOrInsert(codec, 0) + 1);
  }
  const codecCountTotal = calls.length;

  const codecStatistics = [...codecCountPerType].map(([name, count]): CodecStatistics[number] => {
    const percentage = codecCountTotal === 0 ? 0 : (count * 100) / codecCountTotal;

    return [name, percentage, count];
  });

  return [codecCountTotal, codecStatistics] as const;
}

export function CallList({ date }: CallListProps) {
  const { data: callDetailsForDay } = useSuspenseQuery(callDetailsByDateQueryOptions(date));

  if (!callDetailsForDay.length) {
    return <p>No calls</p>;
  }

  const [numberOfReceiveCodecs, statisticsReceiveCodecs] = getCallStatistics(
    callDetailsForDay,
    ({ codecs }) => codecs.receive,
  );
  const [numberOfSendCodecs, statisticsSendCodecs] = getCallStatistics(
    callDetailsForDay,
    ({ codecs }) => codecs.send,
  );

  return (
    <>
      <h2>Codecs statistics</h2>

      <h3>Receive codecs ({numberOfReceiveCodecs})</h3>
      <section>
        <pre style={{ whiteSpace: 'pre-wrap' }}>
          {JSON.stringify(statisticsReceiveCodecs, null, 4)}
        </pre>
      </section>

      <h3>Sent codecs ({numberOfSendCodecs})</h3>
      <section>
        <pre style={{ whiteSpace: 'pre-wrap' }}>
          {JSON.stringify(statisticsSendCodecs, null, 4)}
        </pre>
      </section>

      <h3>List</h3>
      <section>
        <ul>
          {callDetailsForDay.map(({ dateTime, codecs }) => (
            <li key={dateTime}>
              <time dateTime={dateTime}>{dateTime}</time> (send: {codecs.send ?? 'none'}, receive:{' '}
              {codecs.receive ?? 'none'})
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
