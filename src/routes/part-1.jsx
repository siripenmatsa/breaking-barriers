import { createFileRoute } from "@tanstack/react-router";
import { listPanels } from "@/lib/server-fns";
import PartPage from "@/components/story/PartPage";

export const Route = createFileRoute("/part-1")({
  loader: () => listPanels({ data: { part: 1 } }),
  head: () => ({ meta: [{ title: "Part 1: A Campus Built for Men · Breaking Barriers" }] }),
  component: Page,
});

function Page() {
  return <PartPage n={1} panels={Route.useLoaderData()} />;
}