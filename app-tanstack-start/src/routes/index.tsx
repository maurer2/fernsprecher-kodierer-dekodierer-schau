import { createFileRoute, Link } from '@tanstack/react-router';

export const Route = createFileRoute('/')({
  component: Home,
});

function Home() {
  return (
    <main>
      <h1>Welcome to TanStack Start</h1>
      <p>
        <Link
          to="/$date"
          params={{ date: '2022-02-01' }}
        >
          2022-02-01
        </Link>
      </p>
    </main>
  );
}
