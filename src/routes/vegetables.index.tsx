import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, ArrowRight } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { VegetableCard } from "@/components/VegetableCard";
import { vegetables } from "@/data/vegetables";
import { pageUrl } from "@/lib/site";
import { breadcrumbSchema, itemListSchema, ldScript } from "@/lib/structured-data";

export const Route = createFileRoute("/vegetables/")({
  head: () => ({
    meta: [
      { title: "All Brassicaceae Vegetables - Brassica" },
      {
        name: "description",
        content:
          "Browse turnips, radishes, broccoli, kale, cabbage, and more. Filter by season, region, and type.",
      },
      {
        property: "og:title",
        content: "All Brassicaceae Vegetables - Brassica",
      },
      {
        property: "og:description",
        content:
          "Browse turnips, radishes, broccoli, kale, cabbage, and more. Filter by season, region, and type.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl("/vegetables") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: pageUrl("/vegetables") }],
    scripts: [
      ldScript(
        itemListSchema(
          "Brassicaceae vegetables",
          vegetables.map((v) => ({ name: v.name, path: `/vegetables/${v.slug}` })),
        ),
      ),
      ldScript(breadcrumbSchema([{ name: "Vegetables", path: "/vegetables" }])),
    ],
  }),
  component: VegetablesIndex,
});

const allTags = Array.from(new Set(vegetables.flatMap((v) => v.tags))).sort();

function VegetablesIndex() {
  const [query, setQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return vegetables.filter((v) => {
      const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
      const haystack = [v.name, v.scientificName, v.description, v.origin, v.taste, ...v.tags]
        .join(" ")
        .toLowerCase();
      const matchesQuery = terms.every((t) => haystack.includes(t));
      const matchesTag = selectedTag ? v.tags.includes(selectedTag) : true;
      return matchesQuery && matchesTag;
    });
  }, [query, selectedTag]);

  return (
    <div>
      <HeroSection
        title="Explore every vegetable"
        subtitle="From familiar broccoli to rare global turnips and radishes. Search by name, origin or taste, or filter by type to find your next favorite Brassica."
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-2xl border border-border/60 bg-card p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search
                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search vegetables"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, origin, taste or tag..."
                className="w-full rounded-xl border border-input bg-background py-2.5 pl-10 pr-4 text-sm text-foreground outline-none ring-primary placeholder:text-muted-foreground focus:ring-2"
              />
            </div>
            <button
              type="button"
              aria-expanded={showFilters}
              aria-controls="vegetable-filters"
              onClick={() => setShowFilters((open) => !open)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-input bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              Filters
              {selectedTag && (
                <span className="rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                  1
                </span>
              )}
            </button>
          </div>
          {(showFilters || selectedTag) && (
            <div
              id="vegetable-filters"
              className="mt-4 flex flex-wrap items-center gap-2 border-t border-border/60 pt-4"
            >
              <button
                type="button"
                onClick={() => setSelectedTag(null)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedTag === null
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                All
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={selectedTag === tag}
                  onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                    selectedTag === tag
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          )}
          <p className="mt-3 text-xs text-muted-foreground" aria-live="polite">
            Showing {filtered.length} of {vegetables.length} vegetables
          </p>
        </div>

        {filtered.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((vegetable) => (
              <VegetableCard key={vegetable.slug} vegetable={vegetable} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-border/60 bg-card py-16 text-center">
            <p className="text-muted-foreground">No vegetables match your search.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedTag(null);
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
