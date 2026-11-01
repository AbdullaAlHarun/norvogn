import { getCatalogueModel } from "./catalogue";

// Preserve the two-trailer / two-other-model order. Names, descriptions,
// classifications and photographs come from the shared catalogue records.
const featuredModelSlugs = [
  "square-food-trailer",
  "air-stream-trailer",
  "volkswagen-t1-truck",
  "high-roof-vw-truck",
] as const;

export const featuredModels = featuredModelSlugs.map((slug) => {
  const model = getCatalogueModel(slug);
  if (!model?.image) throw new Error(`Featured model requires a catalogue photograph: ${slug}`);
  return { ...model, image: model.image };
});
