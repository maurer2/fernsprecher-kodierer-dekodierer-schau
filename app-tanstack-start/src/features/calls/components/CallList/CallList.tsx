import { useSuspenseQuery } from '@tanstack/react-query';

import { callsForDayQueryOptions } from '#features/calls/callList.functions';

type CallListProps = {
  date: string;
};

export function CallList({ date }: CallListProps) {
  const { data: callsForDay } = useSuspenseQuery(callsForDayQueryOptions(date));

  if (callsForDay.length === 0) {
    return <p>No calls</p>;
  }

  return (
    <ul>
      {callsForDay.map(({ dateTime, codecs }) => (
        <li key={dateTime}>
          <time dateTime={dateTime}>{dateTime}</time> (send: {codecs.send ?? 'none'}, receive:{' '}
          {codecs.receive ?? 'none'})
        </li>
      ))}
    </ul>
  );
}
