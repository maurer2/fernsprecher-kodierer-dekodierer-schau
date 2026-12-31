import { TanStackDevtools, type TanStackDevtoolsReactPlugin } from '@tanstack/react-devtools';
import { ReactQueryDevtoolsPanel } from '@tanstack/react-query-devtools';
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools';

const plugins: TanStackDevtoolsReactPlugin[] = [
  {
    id: 'tanstack-router',
    name: 'TanStack Router',
    defaultOpen: true,
    render: <TanStackRouterDevtoolsPanel />,
  },
  {
    id: 'tanstack-query',
    name: 'TanStack Query',
    defaultOpen: true,
    render: <ReactQueryDevtoolsPanel />,
  },
];

export function DevTools() {
  return (
    <TanStackDevtools
      plugins={plugins}
      config={{
        position: 'bottom-right',
        triggerMode: 'fixed',
      }}
    />
  );
}
