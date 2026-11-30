import { createFileRoute } from "@tanstack/react-router";
import { listPanels } from "@/lib/server-fns";
import PartPage from "@/components/story/PartPage";

export const Route = createFileRoute("/part-5")({
  loader: () => listPanels({ data: { part: 5 } }),
  head: () => ({ meta: [{ title: "Part 5: Creating a Lasting Community · Breaking Barriers" }] }),
  component: Page,
});

function Page() {
  return <PartPage n={5} panels={Route.useLoaderData()} />;
}