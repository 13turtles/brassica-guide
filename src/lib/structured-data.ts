/**
 * schema.org JSON-LD builders. Every URL goes through `pageUrl` / `absoluteUrl`, so output
 * follows BASE_PATH / VITE_SITE_URL like the rest of the site.
 */
import { assetUrl, pageUrl, publicUrl } from "./site";
import type { Recipe } from "@/data/recipes";
import type { Vegetable } from "@/data/vegetables";

const SITE_NAME = "Brassica";

type Json = Record<string, unknown>;

/** A `<script type="application/ld+json">` entry for a route's `head().scripts`. */
export function ldScript(schema: Json) {
  // `<` is escaped so text from our data can never close the script element early.
  return {
    type: "application/ld+json",
    children: JSON.stringify(schema).replace(/</g, "\\u003c"),
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: pageUrl(crumb.path),
    })),
  };
}

/** Site-wide entities, emitted from the root route. */
export function siteSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${pageUrl("/")}#website`,
        name: SITE_NAME,
        alternateName: "Brassica: The Brassicaceae Vegetable Guide",
        url: pageUrl("/"),
        inLanguage: "en",
        publisher: { "@id": `${pageUrl("/")}#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${pageUrl("/")}#organization`,
        name: SITE_NAME,
        url: pageUrl("/"),
        logo: publicUrl("apple-touch-icon.png"),
        sameAs: ["https://github.com/13turtles/brassica-guide"],
      },
    ],
  };
}

export function aboutPageSchema(description: string): Json {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${SITE_NAME}`,
    description,
    url: pageUrl("/about"),
    inLanguage: "en",
    isPartOf: { "@id": `${pageUrl("/")}#website` },
    about: { "@id": `${pageUrl("/")}#organization` },
  };
}

export function itemListSchema(name: string, items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: pageUrl(item.path),
    })),
  };
}

export function vegetableSchema(vegetable: Vegetable): Json {
  const url = pageUrl(`/vegetables/${vegetable.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: vegetable.name,
    description: vegetable.description,
    url,
    mainEntityOfPage: url,
    image: assetUrl(vegetable.image),
    inLanguage: "en",
    author: { "@id": `${pageUrl("/")}#organization` },
    publisher: { "@id": `${pageUrl("/")}#organization` },
    isPartOf: { "@id": `${pageUrl("/")}#website` },
    about: {
      "@type": "Taxon",
      name: vegetable.scientificName,
      alternateName: vegetable.name,
      description: vegetable.description,
    },
    keywords: vegetable.tags.join(", "),
  };
}

/** "1 hr 15 min" -> "PT1H15M"; notes such as "+ chilling" are ignored (not active time). */
export function toIsoDuration(text: string): string | undefined {
  const hours = /(\d+)\s*hr/.exec(text)?.[1];
  const minutes = /(\d+)\s*min/.exec(text)?.[1];
  if (!hours && !minutes) return undefined;
  return `PT${hours ? `${hours}H` : ""}${minutes ? `${minutes}M` : ""}`;
}

export function recipeSchema(recipe: Recipe): Json {
  const url = pageUrl(`/recipes/${recipe.slug}`);
  const totalTime = toIsoDuration(recipe.time);
  return {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.title,
    description: recipe.description,
    url,
    mainEntityOfPage: url,
    image: assetUrl(recipe.image),
    inLanguage: "en",
    author: { "@id": `${pageUrl("/")}#organization` },
    publisher: { "@id": `${pageUrl("/")}#organization` },
    recipeCuisine: recipe.cuisine,
    ...(totalTime ? { totalTime } : {}),
    recipeYield: `${recipe.servings} servings`,
    keywords: recipe.dietaryTags.join(", "),
    recipeIngredient: recipe.ingredients.map((i) => `${i.amount} ${i.item}`.trim()),
    recipeInstructions: recipe.steps.map((step, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      ...(step.title ? { name: step.title } : {}),
      text: step.instruction,
    })),
  };
}
