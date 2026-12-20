import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, ArrowRight, ChevronDown } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { RecipeCard } from "@/components/RecipeCard";
import { cuisineGroup, recipeMinutes, recipes } from "@/data/recipes";
import { getVegetableBySlug } from "@/data/vegetables";
import { pageUrl } from "@/lib/site";
import { breadcrumbSchema, itemListSchema, ldScript } from "@/lib/structured-data";

export const Route = createFileRoute("/recipes/")({
  head: () => ({
    meta: [
      { title: "Brassicaceae Recipes - Brassica" },
      {
        name: "description",
        content:
          "Global recipes for turnips, radishes, broccoli, kale, cabbage, and more. Filter by cuisine, difficulty, and dietary tags.",
      },
      { property: "og:title", content: "Brassicaceae Recipes - Brassica" },
      {
        property: "og:description",
        content: "Global recipes for turnips, radishes, broccoli, kale, cabbage, and more.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl("/recipes") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: pageUrl("/recipes") }],
    scripts: [
      ldScript(
        itemListSchema(
          "Brassicaceae recipes",
          recipes.map((r) => ({ name: r.title, path: `/recipes/${r.slug}` })),
        ),
      ),
      ldScript(breadcrumbSchema([{ name: "Recipes", path: "/recipes" }])),
    ],
  }),
  component: RecipesIndex,
});

const allCuisines = Array.from(new Set(recipes.map(cuisineGroup))).sort();
const allDifficulties = ["Easy", "Medium", "Advanced"] as const;
const timeBands = [
  { value: "quick", label: "Up to 15 min", test: (m: number) => m <= 15 },
  { value: "medium", label: "16–30 min", test: (m: number) => m > 15 && m <= 30 },
  { value: "long", label: "Over 30 min", test: (m: number) => m > 30 },
] as const;

const selectClass =
  "w-full appearance-none rounded-xl border border-input bg-background py-2 pl-3 pr-9 text-sm text-foreground outline-none ring-primary focus:ring-2";

function FilterSelect({
  label,
  value,
  onChange,
  allLabel,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  allLabel: string;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="relative min-w-40 flex-1 sm:flex-none">
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={selectClass}
      >
        <option value="">{allLabel}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
    </div>
  );
}

function RecipesIndex() {
  const [query, setQuery] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [time, setTime] = useState("");

  const filtered = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    const band = timeBands.find((b) => b.value === time);
    return recipes.filter((r) => {
      const haystack = [
        r.title,
        r.description,
        r.cuisine,
        cuisineGroup(r),
        r.difficulty,
        ...r.dietaryTags,
        ...r.ingredients.map((i) => i.item),
        ...r.relatedVegetableSlugs.map((slug) => getVegetableBySlug(slug)?.name ?? slug),
      ]
        .join(" ")
        .toLowerCase();
      return (
        terms.every((t) => haystack.includes(t)) &&
        (!cuisine || cuisineGroup(r) === cuisine) &&
        (!difficulty || r.difficulty === difficulty) &&
        (!band || band.test(recipeMinutes(r)))
      );
    });
  }, [query, cuisine, difficulty, time]);

  const hasFilters = Boolean(cuisine || difficulty || time);
  const clearAll = () => {
    setQuery("");
    setCuisine("");
    setDifficulty("");
    setTime("");
  };

  return (
    <div>
      <HeroSection
        title="Recipes from around the world"
        subtitle="Turnips, radishes, broccoli, and more, transformed into global dishes with clear steps and practical tips."
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-2xl border border-border/60 bg-card p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search
                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search recipes"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by dish, ingredient, vegetable, cuisine or tag (e.g. vegan)..."
                className="w-full rounded-xl border border-input bg-background py-2.5 pl-10 pr-4 text-sm text-foreground outline-none ring-primary placeholder:text-muted-foreground focus:ring-2"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <SlidersHorizontal
                className="hidden h-4 w-4 text-muted-foreground sm:block"
                aria-hidden="true"
              />
              <FilterSelect
                label="Cuisine"
                value={cuisine}
                onChange={setCuisine}
                allLabel="All cuisines"
                options={allCuisines.map((c) => ({ value: c, label: c }))}
              />
              <FilterSelect
                label="Difficulty"
                value={difficulty}
                onChange={setDifficulty}
                allLabel="All difficulties"
                options={allDifficulties.map((d) => ({ value: d, label: d }))}
              />
              <FilterSelect
                label="Time"
                value={time}
                onChange={setTime}
                allLabel="Preparation time"
                options={timeBands.map((b) => ({ value: b.value, label: b.label }))}
              />
              {hasFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setCuisine("");
                    setDifficulty("");
                    setTime("");
                  }}
                  className="text-sm font-medium text-primary hover:underline"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
          <p className="mt-3 text-xs text-muted-foreground" aria-live="polite">
            Showing {filtered.length} of {recipes.length} recipes
          </p>
        </div>

        {filtered.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-border/60 bg-card py-16 text-center">
            <p className="text-muted-foreground">No recipes match your filters.</p>
            <button
              type="button"
              onClick={clearAll}
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              Clear filters
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
