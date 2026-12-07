export type CaseGalleryImage = { src: string; alt: string };

function sortedGlobUrls(pattern: Record<string, string>): string[] {
  return Object.keys(pattern)
    .sort((a, b) => a.localeCompare(b))
    .map((key) => pattern[key]);
}

const metalCabinetModules = import.meta.glob<string>("@/assets/cases/metal-cabinet/*.jpg", {
  eager: true,
  import: "default",
});

export const METAL_CABINET_GALLERY: CaseGalleryImage[] = sortedGlobUrls(
  metalCabinetModules as Record<string, string>,
).map((src, index) => ({
  src,
  alt: `Металлический шкаф — фото ${index + 1}`,
}));