import { useSuspenseQuery } from '@tanstack/react-query';

import { callDetailsByDateQueryOptions } from '#features/calls/callList.functions';

type CallListProps = {
  date: string;
};

export function CallList({ date }: CallListProps) {
  const { data: callDetailsForDay } = useSuspenseQuery(callDetailsByDateQueryOptions(date));

  if (callDetailsForDay.length === 0) {
    return <p>No calls</p>;
  }

  return (
    <ul>
      {callDetailsForDay.map(({ dateTime, codecs }) => (
        <li key={dateTime}>
          <time dateTime={dateTime}>{dateTime}</time> (send: {codecs.send ?? 'none'}, receive:{' '}
          {codecs.receive ?? 'none'})
        </li>
      ))}
    </ul>
  );
}
