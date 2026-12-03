import sourceModels from "./source/foodtrucks.json";
import squareImage from "../../public/images/catalogue/norvogn/square1-norvogn.webp";
import airstreamImage from "../../public/images/catalogue/norvogn/airstream1-norvogn.webp";
import bakasImage from "../../public/images/catalogue/norvogn/bakas1-norvogn.webp";
import t1Image from "../../public/images/catalogue/norvogn/volkswagen1-norvogn.webp";
import kioskImage from "../../public/images/catalogue/norvogn/whitekiosk1-norvogn.webp";
import highRoofImage from "../../public/images/catalogue/norvogn/highroofvw1-norvogn.webp";
import sideOpeningImage from "../../public/images/catalogue/norvogn/sideopeningvw1-norvogn.webp";
import citroenImage from "../../public/images/catalogue/norvogn/towablecitroen1-norvogn.webp";
import mirrorImage from "../../public/images/catalogue/norvogn/mirroredairstream1-norvogn.webp";
import compactExterior from "../../public/images/catalogue/compact/dsc02926-30.webp";
import compactSide from "../../public/images/catalogue/compact/dsc02911-19.webp";
import compactInterior from "../../public/images/catalogue/compact/dsc02930-33.webp";
import compactReverse from "../../public/images/catalogue/compact/dsc02940-43.webp";
import compactWorkArea from "../../public/images/catalogue/compact/dsc02932-35.webp";

export type ModelCategory = "trailer" | "truck" | "kiosk" | "unconfirmed";

type CatalogueModel = {
  id: number;
  key: string;
  slug: string;
  category: ModelCategory;
  classificationEvidence: string;
  image: { src: string; width: number; height: number } | null;
};

export type CataloguePhotograph = NonNullable<CatalogueModel["image"]>;

// Only explicit source descriptions establish a configuration. A model name
// containing "Truck" does not establish propulsion. Do not publish raw source
// specifications or approval claims without manufacturer verification.
const definitions = [
  { id: 1, key: "square", slug: "square-food-trailer", category: "trailer", classificationEvidence: "Trailer with tow bar and brake system in source features." },
  { id: 2, key: "airstream", slug: "air-stream-trailer", category: "trailer", classificationEvidence: "Trailer with stainless steel tow bar in source features." },
  { id: 3, key: "bakas", slug: "bakas-lovely-coffee-truck", category: "unconfirmed", classificationEvidence: "Decorative steering wheel and dashboard; propulsion not established." },
  { id: 4, key: "t1", slug: "volkswagen-t1-truck", category: "unconfirmed", classificationEvidence: "Source mixes kiosk, electric and trailer configurations." },
  { id: 5, key: "whiteKiosk", slug: "white-coffee-kiosk", category: "kiosk", classificationEvidence: "Explicit kiosk description; no motorized configuration stated." },
  { id: 6, key: "highRoof", slug: "high-roof-vw-truck", category: "unconfirmed", classificationEvidence: "Engine described as an optional addition; base configuration unclear." },
  { id: 7, key: "sideOpening", slug: "side-opening-roof-vw-food-truck", category: "unconfirmed", classificationEvidence: "No propulsion or towable configuration established by source features." },
  { id: 8, key: "citroen", slug: "towable-citroen-high-roof-food-trailer", category: "trailer", classificationEvidence: "Explicitly described as towable in source." },
  { id: 9, key: "mirror", slug: "mirror-stainless-steel-airstream-food-trailer", category: "trailer", classificationEvidence: "Explicit trailer description with axle and brake system in source." },
  { id: 10, key: "compact", slug: "compact-food-trailer", category: "trailer", classificationEvidence: "Explicit food-trailer entry on supplier catalogue 1 PDF page 24. Original photographs show a tow bar, distinct body profile, side/end serving openings and a drinks-service interior; not merely a colour variant of the page 25 Air Stream example." },
] as const satisfies readonly Omit<CatalogueModel, "image">[];

export type ModelContentKey = (typeof definitions)[number]["key"];

// The project owner authorized the nine manufacturer lead photographs on
// 2026-10-31, including rebranding GO VENTURE marks, and reaffirmed public use
// on 2026-12-03. See docs/task13-launch-readiness.md for the permission record.
// Norvogn copies retain the original dimensions; original source files remain.
const approvedImages = {
  1: squareImage, 2: airstreamImage, 3: bakasImage,
  4: t1Image, 5: kioskImage, 6: highRoofImage,
  7: sideOpeningImage, 8: citroenImage, 9: mirrorImage,
  // Owner approved all five existing Compact images for public website use on
  // 2026-12-03, preserving their current treatments and embedded branding.
  10: compactExterior,
} as const;

export const catalogueModels = definitions.map((definition) => {
  const source = sourceModels.find((model) => model.id === definition.id);
  if (!source) throw new Error(`Missing catalogue source record ${definition.id}`);

  return {
    ...definition,
    name: source.name,
    // Original records and image references are retained without reinterpretation.
    source,
    image: approvedImages[definition.id] as CatalogueModel["image"],
    // Source paths stay separate. Compact's original embedded marks are retained
    // under the owner's public-use approval; never duplicate a photograph for slots.
    photographs: definition.id === 10
      ? [compactExterior, compactSide, compactInterior, compactReverse, compactWorkArea] satisfies CataloguePhotograph[]
      : [approvedImages[definition.id]] satisfies CataloguePhotograph[],
  };
});

export function getCatalogueModelName(model: (typeof catalogueModels)[number], locale: "nb" | "en") {
  return model.source.localizedNames?.[locale] ?? model.name;
}

export function getCatalogueModel(slug: string) {
  return catalogueModels.find((model) => model.slug === slug);
}

type ModelId = (typeof definitions)[number]["id"];

// Editorial associations by model identity; they make no specification claims.
const relatedModelIds = {
  1: [2, 8, 9], 2: [9, 1, 8], 3: [5, 4, 6],
  4: [6, 7, 3], 5: [3, 1, 2], 6: [4, 7, 3],
  7: [6, 4, 3], 8: [1, 2, 9], 9: [2, 1, 8],
  10: [2, 9, 1],
} as const satisfies Record<ModelId, readonly ModelId[]>;

export function getRelatedModels(id: ModelId) {
  return relatedModelIds[id]
    .map((relatedId) => catalogueModels.find((model) => model.id === relatedId))
    .filter((model) => model !== undefined);
}
