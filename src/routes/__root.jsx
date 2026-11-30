import { HeadContent, Outlet, createRootRoute } from "@tanstack/react-router";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { NotFound } from "@/components/NotFound";

// Static version: the page shell (fonts, viewport, description) lives in index.html.
// Per-page <title> still comes from each route's head().
export const Route = createRootRoute({
  head: () => ({ meta: [{ title: "Breaking Barriers" }] }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  component: RootComponent,
});

function RootComponent() {
  return (
    <>
      <HeadContent />
      <Outlet />
    </>
  );
}
