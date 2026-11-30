import Reveal from "@/components/story/Reveal";
import PanelHeader from "@/components/story/PanelHeader";
import PanelText from "@/components/story/PanelText";
import ArtifactImage from "@/components/story/ArtifactImage";

// Large archival image with the blurb on a solid card overlapping its edge.
export default function OverlayPanel({ panel, index, total, nav }) {
  return (
    <section id={`panel-${index}`} aria-label={panel.title} className="scroll-mt-[68px] bg-secondary/60 px-5 py-14 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <PanelHeader panel={panel} index={index} total={total} />
        </Reveal>
        <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="space-y-8 lg:col-span-7 lg:col-start-1 lg:row-start-1">
            {(panel.images || []).map((im, i) => (
              <ArtifactImage key={i} image={im} imgClassName="max-h-[80vh]" />
            ))}
          </Reveal>
          <Reveal className="relative z-10 rounded-xl border border-border bg-card p-6 shadow-2xl md:p-9 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:-ml-6 lg:mb-6">
            <PanelText panel={panel} />
            {nav}
          </Reveal>
        </div>
      </div>
    </section>
  );
}