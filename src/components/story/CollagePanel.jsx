import Reveal from "@/components/story/Reveal";
import PanelHeader from "@/components/story/PanelHeader";
import PanelText from "@/components/story/PanelText";
import ArtifactImage from "@/components/story/ArtifactImage";

// Several images gathered as a collage, with the blurb underneath.
export default function CollagePanel({ panel, index, total, nav }) {
  const imgs = panel.images || [];
  const cols = imgs.length >= 3 ? "md:grid-cols-3" : imgs.length === 2 ? "md:grid-cols-2" : "";
  return (
    <section id={`panel-${index}`} aria-label={panel.title} className="scroll-mt-[68px] px-5 py-14 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <PanelHeader panel={panel} index={index} total={total} />
        </Reveal>
        <Reveal className={`mt-8 grid items-start gap-8 lg:mt-12 ${cols}`}>
          {imgs.map((im, i) => (
            <ArtifactImage key={i} image={im} imgClassName="max-h-[60vh]" />
          ))}
        </Reveal>
        <Reveal className="mx-auto mt-12">
          <PanelText panel={panel} />
          {nav}
        </Reveal>
      </div>
    </section>
  );
}