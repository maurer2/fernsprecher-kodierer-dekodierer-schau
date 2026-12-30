import { useSuspenseQuery } from '@tanstack/react-query';

import { callDetailsByDateQueryOptions } from '#features/calls/callList.functions';
import useCallStatistics from '#hooks/useCallStatistics/useCallStatistics';

type CallListProps = {
  date: string;
};

export function CallList({ date }: CallListProps) {
  const { data: callDetailsForDay } = useSuspenseQuery(callDetailsByDateQueryOptions(date));

  if (!callDetailsForDay.length) {
    return <p>No calls</p>;
  }

  const receiveCodecs = callDetailsForDay.map((entry) => entry.codecs.receive);
  const sendCodecs = callDetailsForDay.map((entry) => entry.codecs.send);

  // todo: turn it into a helper as it is not a real hook
  const [numberOfReceiveCodecs, statisticsReceiveCodecs] = useCallStatistics(receiveCodecs);
  const [numberOfSendCodecs, statisticsSendCodecs] = useCallStatistics(sendCodecs);

  return (
    <>
      <h2>Codecs statistics</h2>
      <h3>Receive codecs ({numberOfReceiveCodecs})</h3>
      <pre style={{ whitespace: 'pre-wrap' }}>
        {JSON.stringify(statisticsReceiveCodecs, null, 4)}
      </pre>

      <h3>Sent codecs ({numberOfSendCodecs})</h3>
      <pre style={{ whitespace: 'pre-wrap' }}>{JSON.stringify(statisticsSendCodecs, null, 4)}</pre>

      <h3>List</h3>
      <ul>
        {callDetailsForDay.map(({ dateTime, codecs }) => (
          <li key={dateTime}>
            <time dateTime={dateTime}>{dateTime}</time> (send: {codecs.send ?? 'none'}, receive:{' '}
            {codecs.receive ?? 'none'})
          </li>
        ))}
      </ul>
    </>
  );
}
