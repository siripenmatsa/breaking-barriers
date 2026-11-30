import { PARTS } from "@/lib/parts";
import TimelineItem from "@/components/timeline/TimelineItem";

export default function Timeline() {
  return (
    <ol className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-y-5 px-5 lg:grid-cols-5 lg:gap-y-0 lg:px-6">
      {PARTS.map((part, i) => (
        <TimelineItem key={part.n} part={part} index={i} total={PARTS.length} />
      ))}
    </ol>
  );
}