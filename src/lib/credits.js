// Builds the two credit lists ("in order of presentation") from a part's panels.
export function buildCredits(panels) {
  const quotes = [];
  const photos = [];
  panels.forEach((p) => {
    (p.quotations || []).forEach((q) => quotes.push(q));
    (p.images || []).forEach((im) =>
      photos.push({
        text: im.caption || `${p.date_label}, ${p.title}: no caption or credit appears on the presentation slide.`,
      }),
    );
  });
  return { quotes, photos };
}