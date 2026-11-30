const btn =
  "inline-flex min-h-[48px] items-center justify-center rounded-full border border-primary px-6 font-ui text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground";

export default function PanelNav({ first, last, onPrev, onNext, nextLabel }) {
  return (
    <nav aria-label="Event navigation" className="mt-8 flex items-center justify-between gap-3 border-t border-border pt-5">
      <button type="button" className={btn} onClick={onPrev}>
        {first ? "↑ Part opening" : "← Previous"}
      </button>
      <button type="button" className={btn} onClick={onNext} aria-label={last ? nextLabel : "Next event"}>
        Next →
      </button>
    </nav>
  );
}