import PanelNav from "@/components/story/PanelNav";
import SplitPanel from "@/components/story/SplitPanel";
import OverlayPanel from "@/components/story/OverlayPanel";
import CollagePanel from "@/components/story/CollagePanel";
import StickyPanel from "@/components/story/StickyPanel";

export default function Panel({ panel, index, total, onPrev, onNext, nextLabel }) {
  const nav = (
    <PanelNav first={index === 0} last={index === total - 1} onPrev={onPrev} onNext={onNext} nextLabel={nextLabel} />
  );
  const props = { panel, index, total, nav };
  switch (panel.layout) {
    case "overlay":
      return <OverlayPanel {...props} />;
    case "collage":
      return <CollagePanel {...props} />;
    case "sticky":
      return <StickyPanel {...props} />;
    case "split-right":
      return <SplitPanel {...props} side="right" />;
    default:
      return <SplitPanel {...props} side="left" />;
  }
}