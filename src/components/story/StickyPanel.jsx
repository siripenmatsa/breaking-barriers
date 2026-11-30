import PanelHeader from "@/components/story/PanelHeader";
import PanelText from "@/components/story/PanelText";
import ArtifactImage from "@/components/story/ArtifactImage";

// The image stays pinned while its text card scrolls up over it, then releases.
// Pinning is switched off for visitors who prefer reduced motion.
export default function StickyPanel({ panel, index, total, nav }) {
  const imgs = panel.images || [];
  const imgClass = imgs.length > 1 ? "max-h-[34vh]" : "max-h-[calc(100vh-160px)]";
  return (
    <section id={`panel-${index}`} aria-label={panel.title} className="scroll-mt-[68px] bg-secondary/60 px-5 py-14 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12 lg:gap-0">
        <div className="space-y-6 lg:sticky lg:top-[84px] lg:col-span-7 lg:self-start motion-reduce:static">
          {imgs.map((im, i) => (
            <ArtifactImage key={i} image={im} imgClassName={imgClass} />
          ))}
        </div>
        <div className="relative z-10 lg:col-span-5 lg:-ml-12 lg:pb-[18vh] lg:pt-[34vh] motion-reduce:lg:pt-0">
          <div className="rounded-xl border border-border bg-card p-6 shadow-2xl md:p-9">
            <PanelHeader panel={panel} index={index} total={total} />
            <div className="mt-6">
              <PanelText panel={panel} />
            </div>
            {nav}
          </div>
        </div>
      </div>
    </section>
  );
}