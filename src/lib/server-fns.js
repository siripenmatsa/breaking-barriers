// Static version: the panels come from src/data/panels.json (exported from the
// Base44 "Panel" table) instead of the Base44 database. Same call shape as before.
import panels from "@/data/panels.json";

const IMG = import.meta.env.BASE_URL + "images/";
const ALL = panels.map((p) => ({
  ...p,
  images: (p.images || []).map((im) => ({ ...im, url: im.url ? IMG + im.url : im.url })),
}));

export const listPanels = async ({ data } = {}) => {
  const part = data?.part;
  return ALL.filter((p) => !part || p.part === part).sort((a, b) => a.part - b.part || a.order - b.order);
};
