import { vegetables } from "@/data/vegetables";
import { recipes } from "@/data/recipes";

// Resolve every bundled image to its final URL, so an image file can be matched to the
// vegetables/recipes that display it (their `image` field holds the same URL).
const imageUrls = import.meta.glob("../assets/**/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

export interface ImageUse {
  kind: "vegetable" | "recipe";
  slug: string;
  name: string;
}

/** Pages that show the image `file` (path under src/assets, without extension). */
export function pagesUsingImage(file: string): ImageUse[] {
  const url = imageUrls[`../assets/${file}.webp`];
  if (!url) return [];
  return [
    ...vegetables
      .filter((v) => v.image === url)
      .map((v) => ({ kind: "vegetable" as const, slug: v.slug, name: v.name })),
    ...recipes
      .filter((r) => r.image === url)
      .map((r) => ({ kind: "recipe" as const, slug: r.slug, name: r.title })),
  ];
}
