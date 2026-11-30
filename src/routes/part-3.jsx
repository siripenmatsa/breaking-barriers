import { createFileRoute } from "@tanstack/react-router";
import { listPanels } from "@/lib/server-fns";
import PartPage from "@/components/story/PartPage";

export const Route = createFileRoute("/part-3")({
  loader: () => listPanels({ data: { part: 3 } }),
  head: () => ({ meta: [{ title: "Part 3: Finding Their Place on Campus · Breaking Barriers" }] }),
  component: Page,
});

function Page() {
  return <PartPage n={3} panels={Route.useLoaderData()} />;
}