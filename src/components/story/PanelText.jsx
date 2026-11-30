// The blurb: paragraphs stay separate; an optional pull quote slows the reader down.
export default function PanelText({ panel }) {
  const paras = panel.paragraphs || [];
  const after = panel.pull_quote_after ?? paras.length - 1;
  return (
    <div className="max-w-[680px]">
      {paras.map((text, i) => (
        <div key={i}>
          <p className="story-text mb-5 text-foreground">{text}</p>
          {panel.pull_quote && i === after && (
            <blockquote className="my-9 text-center">
              <p className="font-display text-3xl font-semibold italic leading-tight text-primary md:text-[2.4rem]">
                {panel.pull_quote}
              </p>
              {panel.pull_quote_speaker && (
                <footer className="label-caps mt-3 text-foreground/80">{panel.pull_quote_speaker}</footer>
              )}
            </blockquote>
          )}
        </div>
      ))}
    </div>
  );
}