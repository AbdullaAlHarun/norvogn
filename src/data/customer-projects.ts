export type CustomerProjectPhoto = {
  id: "openHatch" | "transport" | "delivery" | "front" | "side";
  src: string;
  width: number;
  height: number;
};

type CustomerProject = {
  id: string;
  contentKey: string;
  photos: readonly [CustomerProjectPhoto, CustomerProjectPhoto, CustomerProjectPhoto, ...CustomerProjectPhoto[]];
};

// Owner-confirmed delivery in Norway. Image order is editorial, not chronological.
// On 2026-12-03 the owner approved public website publication of these five
// photographs (Norvogn7, 6, 5, 2, 1), preserving existing treatments and layouts.
// Permission record: docs/task13-launch-readiness.md.
// Norvogn4 is withheld pending the person's publication permission; Norvogn8 is a render.
// Neither the customer's identity nor the unit's motorization is established here.
export const customerProjects = [
  {
    id: "classic-mobile-food-unit",
    contentKey: "classic",
    photos: [
      { id: "openHatch", src: "/images/customer-projects/classic/open-hatch.webp", width: 1137, height: 852 },
      { id: "transport", src: "/images/customer-projects/classic/transport.webp", width: 1280, height: 1707 },
      { id: "delivery", src: "/images/customer-projects/classic/delivery.webp", width: 1280, height: 1707 },
      { id: "front", src: "/images/customer-projects/classic/front.webp", width: 1280, height: 1707 },
      { id: "side", src: "/images/customer-projects/classic/side.webp", width: 1280, height: 1707 },
    ],
  },
] as const satisfies readonly CustomerProject[];
