import { useSuspenseQuery } from '@tanstack/react-query';
import { createFileRoute, notFound } from '@tanstack/react-router';
import * as z from 'zod';

import { callDetailsByDateQueryOptions } from '#features/calls/call-list.functions';
import { getStatistics } from '#features/calls/codec-statistics';
import { PieChart } from '#features/calls/components/PieChart/PieChart';
import { StatisticsTable } from '#features/calls/components/StatisticsTable/StatisticsTable';
import { placeholder } from '#styles/skeleton.css';

import * as styles from './-day.css';

const dateParamSchema = z.iso.date(); // YYYY-MM-DD

export const Route = createFileRoute('/(day)/$date')({
  beforeLoad: ({ params }) => {
    if (!dateParamSchema.validate(params.date)) {
      throw notFound();
    }
  },
  component: Day,
  pendingComponent: DayPending, // suspense boundary
});

type DayHeadingProps = {
  isPending?: boolean;
};

function DayHeading({ isPending = false }: DayHeadingProps) {
  const { date } = Route.useParams();

  return (
    <h1>
      Call statistics for{' '}
      <time
        dateTime={date}
        // fake placeholder
        className={isPending ? placeholder : undefined}
      >
        {date}
      </time>
    </h1>
  );
}

function DayPending() {
  return <DayHeading isPending />;
}

function Day() {
  const { date } = Route.useParams();
  const { data: callDetailsForDay } = useSuspenseQuery(callDetailsByDateQueryOptions(date));

  if (!callDetailsForDay.length) {
    return (
      <>
        <DayHeading />
        <p>No calls</p>
      </>
    );
  }

  const [numberOfReceiveCodecs, statisticsReceiveCodecs] = getStatistics(
    callDetailsForDay,
    ({ codecs }) => codecs.receive,
  );
  const [numberOfSendCodecs, statisticsSendCodecs] = getStatistics(
    callDetailsForDay,
    ({ codecs }) => codecs.send,
  );

  return (
    <>
      <DayHeading />

      <h2>Receive codecs ({numberOfReceiveCodecs})</h2>
      <section className={styles.section}>
        <div className={styles.table}>
          <StatisticsTable
            codecStatistics={statisticsReceiveCodecs}
            numberOfCodecs={numberOfReceiveCodecs}
          />
        </div>
        <div className={styles.chart}>
          <PieChart codecStatistics={statisticsReceiveCodecs} />
        </div>
      </section>

      <h2>Sent codecs ({numberOfSendCodecs})</h2>
      <section className={styles.section}>
        <div className={styles.table}>
          <StatisticsTable
            codecStatistics={statisticsSendCodecs}
            numberOfCodecs={numberOfSendCodecs}
          />
        </div>
        <div className={styles.chart}>
          <PieChart codecStatistics={statisticsSendCodecs} />
        </div>
      </section>
    </>
  );
}
