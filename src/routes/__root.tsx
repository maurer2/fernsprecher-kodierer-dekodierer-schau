import type { ReactNode } from 'react';
import { noop, type QueryClient } from '@tanstack/react-query';
import { HeadContent, Outlet, Scripts, createRootRouteWithContext } from '@tanstack/react-router';

import { DevTools } from '#components/DevTools/DevTools';
import { callDetailsMapQueryOptions } from '#features/calls/call-list.functions';
import { Navigation } from '#features/calls/components/Navigation/Navigation';
import appCss from '../styles.css?url';

import * as styles from './-root.css';

type RouterContext = {
  queryClient: QueryClient;
};

export const Route = createRootRouteWithContext<RouterContext>()({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        name: 'text-scale', // root font size follows the text size set in the OS
        content: 'scale',
      },
      {
        title: 'TanStack Start Starter',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  loader: ({ context }) => {
    // start the request but don't await it, so that the child elements/loaders are rendered right away
    context.queryClient.query({ ...callDetailsMapQueryOptions, staleTime: 'static' }).catch(noop);
  },
  component: Layout,
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <style
          href="css-layers"
          precedence="high"
        >
          @layer reset, base, components, helpers;
        </style>
        <HeadContent />
      </head>
      <body>
        {children}
        {import.meta.env.DEV ? <DevTools /> : null}
        <Scripts />
      </body>
    </html>
  );
}

function Layout() {
  return (
    <>
      <Navigation />
      <main className={styles.main}>
        <Outlet />
      </main>
    </>
  );
}
