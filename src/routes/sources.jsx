import { createFileRoute, Link } from "@tanstack/react-router";
import { listPanels } from "@/lib/server-fns";
import { PARTS } from "@/lib/parts";
import StoryHeader from "@/components/story/StoryHeader";
import CreditsLedger from "@/components/story/CreditsLedger";
import SiteFooter from "@/components/SiteFooter";

export const Route = createFileRoute("/sources")({
  loader: () => listPanels({ data: {} }),
  head: () => ({ meta: [{ title: "Sources · Breaking Barriers" }] }),
  component: SourcesPage,
});

function SourcesPage() {
  const panels = Route.useLoaderData();
  return (
    <div className="flex min-h-screen flex-col">
      <StoryHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-5 pb-6 pt-16 md:pt-24">
          <p className="label-caps text-primary">Breaking Barriers</p>
          <h1 className="mt-2 font-heading text-4xl font-bold text-primary md:text-5xl">Sources</h1>
          <div className="my-6 h-px w-20 bg-gold" />
          <p className="story-text max-w-[680px]">
            Credits for every quotation and photograph, grouped by part and listed in order of presentation. Primary
            sources come from the Georgia Tech Archives and Special Collections (Georgia Tech Library).
          </p>
        </div>
        {PARTS.map((p) => (
          <CreditsLedger
            key={p.n}
            heading={`Part ${p.n}: ${p.title}`}
            panels={panels.filter((x) => x.part === p.n)}
          />
        ))}
        <div className="px-5 py-10 text-center">
          <Link to="/" className="font-ui text-sm font-semibold text-primary underline-offset-4 hover:underline">
            ← Back to the Timeline
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}