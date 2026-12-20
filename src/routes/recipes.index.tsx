import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, ArrowRight } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { RecipeCard } from "@/components/RecipeCard";
import { recipes } from "@/data/recipes";

export const Route = createFileRoute("/recipes/")({
  head: () => ({
    meta: [
      { title: "Brassicaceae Recipes — Brassica" },
      {
        name: "description",
        content:
          "Global recipes for turnips, radishes, broccoli, kale, cabbage, and more. Filter by cuisine, difficulty, and dietary tags.",
      },
      { property: "og:title", content: "Brassicaceae Recipes — Brassica" },
      {
        property: "og:description",
        content:
          "Global recipes for turnips, radishes, broccoli, kale, cabbage, and more.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://brassica-bites-guide.lovable.app/recipes" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "https://brassica-bites-guide.lovable.app/recipes" },
    ],
  }),
  component: RecipesIndex,
});

const allCuisines = Array.from(new Set(recipes.map((r) => r.cuisine))).sort();
const allDifficulties = ["Easy", "Medium", "Advanced"] as const;

function RecipesIndex() {
  const [query, setQuery] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState<string | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(
    null
  );

  const filtered = useMemo(() => {
    return recipes.filter((r) => {
      const matchesQuery =
        r.title.toLowerCase().includes(query.toLowerCase()) ||
        r.description.toLowerCase().includes(query.toLowerCase()) ||
        r.cuisine.toLowerCase().includes(query.toLowerCase());
      const matchesCuisine = selectedCuisine
        ? r.cuisine === selectedCuisine
        : true;
      const matchesDifficulty = selectedDifficulty
        ? r.difficulty === selectedDifficulty
        : true;
      return matchesQuery && matchesCuisine && matchesDifficulty;
    });
  }, [query, selectedCuisine, selectedDifficulty]);

  return (
    <div>
      <HeroSection
        title="Recipes from around the world"
        subtitle="Turnips, radishes, broccoli, and more — transformed into global dishes with clear steps and practical tips."
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-border/60 bg-card p-4 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search recipes, cuisines, ingredients..."
              className="w-full rounded-xl border border-input bg-background py-2.5 pl-10 pr-4 text-sm text-foreground outline-none ring-primary placeholder:text-muted-foreground focus:ring-2"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <SlidersHorizontal
              className="h-4 w-4 text-muted-foreground"
              aria-hidden="true"
            />
            <select
              value={selectedCuisine ?? ""}
              onChange={(e) => setSelectedCuisine(e.target.value || null)}
              className="rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground outline-none ring-primary focus:ring-2"
            >
              <option value="">All cuisines</option>
              {allCuisines.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select
              value={selectedDifficulty ?? ""}
              onChange={(e) => setSelectedDifficulty(e.target.value || null)}
              className="rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground outline-none ring-primary focus:ring-2"
            >
              <option value="">All difficulties</option>
              {allDifficulties.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            {(selectedCuisine || selectedDifficulty) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCuisine(null);
                  setSelectedDifficulty(null);
                }}
                className="text-sm font-medium text-primary hover:underline"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-border/60 bg-card py-16 text-center">
            <p className="text-muted-foreground">
              No recipes match your filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCuisine(null);
                setSelectedDifficulty(null);
              }}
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
