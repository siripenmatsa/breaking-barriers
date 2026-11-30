import { createFileRoute } from "@tanstack/react-router";
import { listPanels } from "@/lib/server-fns";
import PartPage from "@/components/story/PartPage";

export const Route = createFileRoute("/part-4")({
  loader: () => listPanels({ data: { part: 4 } }),
  head: () => ({ meta: [{ title: "Part 4: Building Institutional Support · Breaking Barriers" }] }),
  component: Page,
});

function Page() {
  return <PartPage n={4} panels={Route.useLoaderData()} />;
}