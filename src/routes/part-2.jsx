import { createFileRoute } from "@tanstack/react-router";
import { listPanels } from "@/lib/server-fns";
import PartPage from "@/components/story/PartPage";

export const Route = createFileRoute("/part-2")({
  loader: () => listPanels({ data: { part: 2 } }),
  head: () => ({ meta: [{ title: "Part 2: The First Generation · Breaking Barriers" }] }),
  component: Page,
});

function Page() {
  return <PartPage n={2} panels={Route.useLoaderData()} />;
}