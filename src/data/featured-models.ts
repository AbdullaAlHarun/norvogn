export type FeaturedModelPreview = {
  id: "compactTrailer" | "modernTrailer" | "retroTruck" | "modernTruck";
  category: "foodTrailers" | "foodTrucks";
};

// Development previews only; replace with verified product data and imagery.
export const featuredModels = [
  { id: "compactTrailer", category: "foodTrailers" },
  { id: "modernTrailer", category: "foodTrailers" },
  { id: "retroTruck", category: "foodTrucks" },
  { id: "modernTruck", category: "foodTrucks" },
] as const satisfies readonly FeaturedModelPreview[];
