import { createFileRoute, notFound } from '@tanstack/react-router';
import * as z from 'zod';

const dateParamSchema = z.iso.date(); // YYYY-MM-DD

export const Route = createFileRoute('/$date')({
  beforeLoad: ({ params }) => {
    if (!dateParamSchema.validate(params.date)) {
      throw notFound();
    }
  },
  component: Day,
});

function Day() {
  const { date } = Route.useParams();

  return (
    <main>
      <h2>
        Calls for <time dateTime={date}>{date}</time>
      </h2>
    </main>
  );
}
