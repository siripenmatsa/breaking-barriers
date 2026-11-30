import Reveal from "@/components/story/Reveal";
import PanelHeader from "@/components/story/PanelHeader";
import PanelText from "@/components/story/PanelText";
import ArtifactImage from "@/components/story/ArtifactImage";

// Image on one side, blurb on the other. Stacks image-first on small screens.
export default function SplitPanel({ panel, index, total, nav, side }) {
  return (
    <section id={`panel-${index}`} aria-label={panel.title} className="scroll-mt-[68px] px-5 py-14 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <PanelHeader panel={panel} index={index} total={total} />
        </Reveal>
        <div className="mt-8 grid items-center gap-8 lg:mt-12 lg:grid-cols-2 lg:gap-14">
          <Reveal className={`space-y-8 ${side === "right" ? "lg:order-last" : ""}`}>
            {(panel.images || []).map((im, i) => (
              <ArtifactImage key={i} image={im} />
            ))}
          </Reveal>
          <Reveal>
            <PanelText panel={panel} />
            {nav}
          </Reveal>
        </div>
      </div>
    </section>
  );
}