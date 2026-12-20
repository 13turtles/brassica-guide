import { createFileRoute, Link } from "@tanstack/react-router";
import { LinkedText } from "@/lib/linkify";
import { ExploreLinks } from "@/components/ExploreLinks";
import { HeroSection } from "@/components/HeroSection";
import { Sun, Droplets, Bug, RotateCcw, Sprout, Shovel } from "lucide-react";
import { vegetables } from "@/data/vegetables";
import { pageUrl } from "@/lib/site";
import { breadcrumbSchema, ldScript } from "@/lib/structured-data";

export const Route = createFileRoute("/growing-guide")({
  head: () => ({
    meta: [
      { title: "Growing Guide - Brassica" },
      {
        name: "description",
        content:
          "Learn how to grow Brassicaceae vegetables: soil, sun, spacing, pests, succession planting, and harvest tips.",
      },
      { property: "og:title", content: "Growing Guide - Brassica" },
      {
        property: "og:description",
        content:
          "Learn how to grow Brassicaceae vegetables: soil, sun, spacing, pests, succession planting, and harvest tips.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl("/growing-guide") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: pageUrl("/growing-guide") }],
    scripts: [ldScript(breadcrumbSchema([{ name: "Growing guide", path: "/growing-guide" }]))],
  }),
  component: GrowingGuide,
});

const tips = [
  {
    icon: Sun,
    title: "Sun & temperature",
    description:
      "Most Brassicas prefer full sun and cool temperatures (60–70°F / 15–21°C). They bolt in summer heat, so plan spring and fall plantings.",
  },
  {
    icon: Shovel,
    title: "Soil preparation",
    description:
      "Rich, well-draining soil with a pH of 6.0–7.5 is ideal. Add compost before planting; consistent moisture prevents bitterness and woodiness.",
  },
  {
    icon: Droplets,
    title: "Watering",
    description:
      "Keep soil evenly moist, especially during germination and root development. Drought stress leads to tough, pungent roots and leaves.",
  },
  {
    icon: Bug,
    title: "Pest management",
    description:
      "Watch for cabbage worms, aphids, flea beetles, and clubroot. Row covers, companion planting, and crop rotation are your best defenses.",
  },
  {
    icon: RotateCcw,
    title: "Succession planting",
    description:
      "Sow fast-growing radishes every 2–3 weeks for continuous harvests. Broccoli, cabbage, and turnips can be succession-planted in spring and fall.",
  },
  {
    icon: Sprout,
    title: "Harvest timing",
    description:
      "Harvest roots when young and tender; pick leafy greens cut-and-come-again. Many Brassicas taste sweeter after a light frost.",
  },
];

function GrowingGuide() {
  return (
    <div>
      <HeroSection
        title="Grow your own Brassicas"
        subtitle="Cool-season crops that reward patience with flavor, nutrition, and beauty. Here's what you need to know to succeed."
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tips.map((tip) => (
            <div key={tip.title} className="rounded-2xl border border-border/60 bg-card p-6">
              <div className="mb-4 inline-flex rounded-xl bg-sage/15 p-3">
                <tip.icon className="h-6 w-6 text-moss" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground">{tip.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                <LinkedText text={tip.description} />
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-card/50 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-2xl font-semibold text-foreground">
            Vegetable-specific growing notes
          </h2>
          <p className="mt-2 text-muted-foreground">
            Quick-start guidance for each vegetable in our collection.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {vegetables.map((vegetable) => (
              <Link
                key={vegetable.slug}
                to="/vegetables/$slug"
                params={{ slug: vegetable.slug }}
                className="group flex items-center gap-4 rounded-2xl border border-border/60 bg-card p-4 transition-colors hover:bg-accent"
              >
                <img
                  src={vegetable.image}
                  alt={vegetable.name}
                  loading="lazy"
                  decoding="async"
                  className="h-14 w-14 rounded-xl object-cover"
                />
                <div>
                  <h3 className="font-display font-semibold text-foreground group-hover:text-primary">
                    {vegetable.name}
                  </h3>
                  <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                    {vegetable.origin} · {vegetable.taste.split(";")[0]}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ExploreLinks
        items={[
          {
            to: "/seasonal-calendar",
            title: "Plan by season",
            description: "When each vegetable peaks in your region.",
          },
          { to: "/recipes", title: "What to cook", description: "Recipes for every harvest." },
          {
            to: "/history",
            title: "Where they come from",
            description: "How these vegetables spread around the world.",
          },
        ]}
      />
    </div>
  );
}
