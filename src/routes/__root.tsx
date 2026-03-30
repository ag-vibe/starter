import { useEffect, type ReactNode } from "react";
import {
  HeadContent,
  Scripts,
  createRootRouteWithContext,
  redirect,
  useRouter,
} from "@tanstack/react-router";
import type { QueryClient } from "@tanstack/react-query";
import TanStackQueryProvider from "@/integrations/tanstack-query/root-provider";
import appCss from "@/styles.css?url";
import { getToken, subscribeAuth, waitForHydration } from "@/lib/auth";

interface RouterContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterContext>()({
  beforeLoad: async ({ location }) => {
    if (typeof window === "undefined") return;

    await waitForHydration();

    if (location.pathname !== "/login" && !getToken()) {
      throw redirect({ to: "/login" });
    }
  },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "ag-vibe starter",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;

    const unsubscribe = subscribeAuth(() => {
      if (!getToken()) {
        void router.navigate({ to: "/login" });
      }
    });

    void waitForHydration().then(() => {
      if (cancelled) return;

      if (router.state.location.pathname !== "/login" && !getToken()) {
        void router.navigate({ to: "/login" });
      }
    });

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [router]);

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <TanStackQueryProvider>{children}</TanStackQueryProvider>
        <Scripts />
      </body>
    </html>
  );
}
