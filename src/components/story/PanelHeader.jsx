export default function PanelHeader({ panel, index, total }) {
  return (
    <header>
      <p className="label-caps text-primary">{panel.date_label}</p>
      <h2 className="mt-2 font-heading text-[1.75rem] font-bold leading-tight text-primary md:text-4xl lg:text-[2.5rem]">
        {panel.title}
      </h2>
      <div className="mt-4 h-px w-20 bg-gold" />
      <div className="mt-3 flex items-center gap-3 font-ui text-xs text-muted-foreground">
        <span>
          Event {index + 1} of {total}
        </span>
        <span aria-hidden className="flex gap-1">
          {Array.from({ length: total }).map((_, i) => (
            <span key={i} className={`h-1 w-5 rounded-full ${i <= index ? "bg-gold" : "bg-border"}`} />
          ))}
        </span>
      </div>
    </header>
  );
}