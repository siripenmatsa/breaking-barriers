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

// Address stored in the QR code, so phone visitors can tap instead of scanning.
const SOURCE_LIST_URL = "https://scanned.page/Y1HVqx";

function SourcesPage() {
  const panels = Route.useLoaderData();
  return (
    <div className="flex min-h-screen flex-col">
      <StoryHeader />
      <main className="flex-1">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 pb-10 pt-16 md:flex-row md:items-start md:justify-between md:pt-24">
          <div>
            <p className="label-caps text-primary">Breaking Barriers</p>
            <h1 className="mt-2 font-heading text-4xl font-bold text-primary md:text-5xl">Sources</h1>
            <div className="my-6 h-px w-20 bg-gold" />
            <p className="story-text max-w-[680px]">
              Credits for every quotation and photograph, grouped by part and listed in order of presentation. Primary
              sources come from the Georgia Tech Archives and Special Collections (Georgia Tech Library).
            </p>
          </div>
          <aside
            aria-label="Full list of sources"
            className="flex w-full shrink-0 items-center gap-5 rounded-lg border border-gold/60 bg-card p-5 shadow-sm md:w-[250px] md:flex-col md:text-center"
          >
            <a href={SOURCE_LIST_URL} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded bg-white p-2">
              <img
                src={import.meta.env.BASE_URL + "images/sources-qr.png"}
                alt="QR code that opens the full list of sources"
                width="200"
                height="200"
                className="size-28 md:size-[200px]"
                style={{ imageRendering: "pixelated" }}
              />
            </a>
            <div>
              <p className="label-caps text-primary">Full list of sources</p>
              <p className="mt-2 font-body text-[0.95rem] leading-snug">Scan the code with a phone camera to see every source.</p>
              <a
                href={SOURCE_LIST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-[44px] items-center font-ui text-sm font-semibold text-primary underline underline-offset-4"
              >
                Or open the list →
              </a>
            </div>
          </aside>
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