import { createFileRoute, Link } from "@tanstack/react-router";
import { ExploreLinks } from "@/components/ExploreLinks";
import { pageUrl } from "@/lib/site";
import { breadcrumbSchema, ldScript } from "@/lib/structured-data";
import { useEffect, useMemo, useState } from "react";
import { Calendar, ArrowRight, MapPin } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { SeasonalMatrix } from "@/components/SeasonalMatrix";
import { vegetables } from "@/data/vegetables";
import { regions, getRegion, defaultRegionId, detectRegionId, peakMonths } from "@/data/regions";

export const Route = createFileRoute("/seasonal-calendar")({
  head: () => ({
    meta: [
      { title: "Interactive Seasonal Calendar - Brassica" },
      {
        name: "description",
        content:
          "Interactive month-by-month peak season chart for Brassicaceae vegetables, updating by growing region from Northern Temperate to Tropical Highlands.",
      },
      { property: "og:title", content: "Interactive Seasonal Calendar - Brassica" },
      {
        property: "og:description",
        content:
          "See peak months for turnips, radishes, kale and more, adjusted to your growing region.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl("/seasonal-calendar") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: pageUrl("/seasonal-calendar") }],
    scripts: [
      ldScript(breadcrumbSchema([{ name: "Seasonal calendar", path: "/seasonal-calendar" }])),
    ],
  }),
  component: SeasonalCalendar,
});

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const STORAGE_KEY = "brassica-region";

function SeasonalCalendar() {
  const [regionId, setRegionId] = useState<string>(defaultRegionId);
  // Prerendered HTML has no user locale/date, so start from stable defaults and fill in the
  // visitor's region and current month after hydration (avoids a hydration mismatch).
  const [activeMonth, setActiveMonth] = useState<number>(0);
  const [currentMonth, setCurrentMonth] = useState<number>(-1); // -1: unknown until hydrated

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      /* storage unavailable (private mode) */
    }
    /* eslint-disable react-hooks/set-state-in-effect -- intentional post-hydration sync */
    setRegionId(saved && regions.some((r) => r.id === saved) ? saved : detectRegionId());
    const month = new Date().getMonth();
    setActiveMonth(month);
    setCurrentMonth(month);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const region = getRegion(regionId);

  function selectRegion(id: string) {
    setRegionId(id);
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      /* ignore */
    }
  }

  const inSeason = useMemo(
    () => vegetables.filter((v) => peakMonths(v.seasonality, region).includes(activeMonth)),
    [region, activeMonth],
  );

  return (
    <div>
      <HeroSection
        title="Eat with the seasons"
        subtitle="Brassicaceae vegetables shine in cool weather. Pick your region and month to see exactly what's at its peak."
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border/60 bg-card p-5">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
            <h2 className="font-display text-base font-semibold text-foreground">
              Your growing region
            </h2>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {regions.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => selectRegion(r.id)}
                aria-pressed={r.id === region.id}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  r.id === region.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border/60 bg-background text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                {r.name}
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{region.blurb}</p>
        </div>

        <div className="mt-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-semibold text-foreground">
              Peak months by vegetable
            </h2>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-3 w-5 rounded bg-sage" /> Peak season
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-3 w-5 rounded bg-muted" /> Off peak
              </span>
              <span>• = current month</span>
            </div>
          </div>
          <SeasonalMatrix
            vegetables={vegetables}
            region={region}
            activeMonth={activeMonth}
            currentMonth={currentMonth}
            onMonthSelect={setActiveMonth}
          />
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {monthNames.map((name, index) => {
            const count = vegetables.filter((v) =>
              peakMonths(v.seasonality, region).includes(index),
            ).length;
            const isActive = index === activeMonth;
            return (
              <button
                key={name}
                type="button"
                onClick={() => setActiveMonth(index)}
                aria-pressed={isActive}
                className={`rounded-xl border p-3 text-left transition-all ${
                  isActive
                    ? "border-primary bg-primary/5 shadow-sm"
                    : "border-border/60 bg-card hover:bg-accent"
                }`}
              >
                <span className="block font-display text-sm font-semibold text-foreground">
                  {name}
                </span>
                <span className="mt-1 block text-xs text-muted-foreground">{count} at peak</span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl border border-border/60 bg-card p-6">
          <div className="mb-4 flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 className="font-display text-xl font-semibold text-foreground">
              Peak in {monthNames[activeMonth]}: {region.name}
            </h2>
          </div>
          {inSeason.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {inSeason.map((vegetable) => (
                <Link
                  key={vegetable.slug}
                  to="/vegetables/$slug"
                  params={{ slug: vegetable.slug }}
                  className="group flex items-center gap-4 rounded-xl border border-border/60 bg-background p-3 transition-colors hover:bg-accent"
                >
                  <img
                    src={vegetable.image}
                    alt={vegetable.name}
                    loading="lazy"
                    decoding="async"
                    className="h-14 w-14 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-display font-semibold text-foreground group-hover:text-primary">
                      {vegetable.name}
                    </h3>
                    <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                      {vegetable.description}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 text-muted-foreground group-hover:text-primary"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">
              No peak-season Brassicas this month; check storage varieties or preserved options.
            </p>
          )}
        </div>
      </section>

      <ExploreLinks
        items={[
          {
            to: "/growing-guide",
            title: "Grow your own",
            description: "Sowing, spacing and succession planting.",
          },
          {
            to: "/recipes",
            title: "Cook what is in season",
            description: "Recipes linked to each vegetable.",
          },
          {
            to: "/health-benefits",
            title: "Why eat Brassicas",
            description: "Nutrients and how to cook to keep them.",
          },
        ]}
      />
    </div>
  );
}
