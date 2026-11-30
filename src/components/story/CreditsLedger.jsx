import { buildCredits } from "@/lib/credits";

// Credits in the style of the Silent Sam exhibit: two numbered lists, in order of presentation.
export default function CreditsLedger({ panels, heading }) {
  const { quotes, photos } = buildCredits(panels);
  return (
    <section aria-label="Credits" className="border-t border-border bg-secondary/50 px-5 py-14">
      <div className="mx-auto max-w-6xl">
        {heading && <h2 className="mb-8 font-heading text-2xl font-bold text-primary">{heading}</h2>}
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="label-caps mb-4 text-primary">Quotations, in order of presentation</h3>
            {quotes.length ? (
              <ol className="list-decimal space-y-3 pl-5 font-body text-[0.95rem] leading-snug marker:font-ui marker:text-foreground/70">
                {quotes.map((q, i) => (
                  <li key={i}>
                    {q.text}
                    {q.speaker ? ` — ${q.speaker}` : ""}
                  </li>
                ))}
              </ol>
            ) : (
              <p className="font-body text-[0.95rem]">No quotations are credited in this part.</p>
            )}
          </div>
          <div>
            <h3 className="label-caps mb-4 text-primary">Photographs, in order of presentation</h3>
            <ol className="list-decimal space-y-3 pl-5 font-body text-[0.95rem] leading-snug marker:font-ui marker:text-foreground/70">
              {photos.map((p, i) => (
                <li key={i}>{p.text}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}