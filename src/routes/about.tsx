import { createFileRoute, Link } from "@tanstack/react-router";
import { HeroSection } from "@/components/HeroSection";
import { Leaf, ExternalLink } from "lucide-react";
import { vegetables } from "@/data/vegetables";
import { recipes } from "@/data/recipes";
import { regions } from "@/data/regions";
import { ExploreLinks } from "@/components/ExploreLinks";
import { pageUrl } from "@/lib/site";
import { aboutPageSchema, breadcrumbSchema, ldScript } from "@/lib/structured-data";

const DESCRIPTION = `About Brassica: a global reference to ${vegetables.length} Brassicaceae vegetables: health benefits, regional seasonality, global varieties, recipes, and cultivation history.`;
const FEEDBACK_URL = "https://github.com/13turtles/brassica-guide/issues/new/choose";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About - Brassica" },
      {
        name: "description",
        content: DESCRIPTION,
      },
      { property: "og:title", content: "About - Brassica" },
      {
        property: "og:description",
        content: DESCRIPTION,
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl("/about") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: pageUrl("/about") }],
    scripts: [
      ldScript(aboutPageSchema(DESCRIPTION)),
      ldScript(breadcrumbSchema([{ name: "About", path: "/about" }])),
    ],
  }),
  component: About,
});

function About() {
  return (
    <div>
      <HeroSection
        title="About Brassica"
        subtitle="A thoughtfully curated reference for one of the world's most nutritious, versatile, and historically significant plant families."
      />

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-8 text-muted-foreground">
          <p className="leading-relaxed">
            Brassica was created to make it easier to understand, cook, and grow Brassicaceae
            vegetables. We focus on global varieties, not just the ones common in Europe and North
            America, because this family has been shaped by farmers and cooks across every
            continent.
          </p>

          <div className="rounded-2xl border border-border/60 bg-card p-6">
            <div className="mb-4 inline-flex rounded-xl bg-sage/15 p-3">
              <Leaf className="h-6 w-6 text-moss" aria-hidden="true" />
            </div>
            <h2 className="font-display text-xl font-semibold text-foreground">
              What you'll find here
            </h2>
            <ul className="mt-4 space-y-3">
              {[
                {
                  to: "/vegetables",
                  text: `Detailed profiles for ${vegetables.length} Brassicaceae vegetables, from turnips and radishes to wasabi, romanesco and komatsuna`,
                },
                {
                  to: "/health-benefits",
                  text: "A dedicated health benefits hub: practical benefits, nutrient deep-dives and cooking science",
                },
                {
                  to: "/seasonal-calendar",
                  text: `An interactive seasonal calendar covering ${regions.length} growing regions across both hemispheres`,
                },
                {
                  to: "/vegetables",
                  text: "Global variety guides and origin stories for every vegetable",
                },
                {
                  to: "/recipes",
                  text: `${recipes.length} curated recipes with clear instructions and dietary tags`,
                },
                {
                  to: "/growing-guide",
                  text: "Cultivation history and a practical growing guide",
                },
              ].map((item) => (
                <li key={item.text} className="flex items-start gap-3 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <Link
                    to={item.to}
                    className="underline decoration-primary/40 underline-offset-2 transition-colors hover:text-primary hover:decoration-primary"
                  >
                    {item.text}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-border/60 pt-5">
              {[
                { value: vegetables.length, label: "Vegetables", to: "/vegetables" },
                { value: recipes.length, label: "Recipes", to: "/recipes" },
                { value: regions.length, label: "Regions", to: "/seasonal-calendar" },
              ].map((stat) => (
                <Link key={stat.label} to={stat.to} className="group block">
                  <div className="font-display text-2xl font-semibold text-foreground group-hover:text-primary">
                    {stat.value}
                  </div>
                  <div className="text-xs uppercase tracking-wide">{stat.label}</div>
                </Link>
              ))}
            </div>
          </div>

          <p className="leading-relaxed">
            This site is for curious home cooks, gardeners, nutrition enthusiasts, and anyone who
            has ever stood in front of a{" "}
            <Link
              to="/vegetables/$slug"
              params={{ slug: "turnips" }}
              className="text-primary underline underline-offset-2"
            >
              turnip
            </Link>{" "}
            and wondered what to do with it. We aim to be accurate, practical, and inspiring,
            without claiming medical authority.
          </p>

          <div className="rounded-2xl border border-border/60 bg-card p-6">
            <h2 className="font-display text-xl font-semibold text-foreground">
              A note on sources
            </h2>
            <p className="mt-2 text-sm leading-relaxed">
              Nutritional and historical information is drawn from established agricultural
              extension resources, peer-reviewed nutrition literature, and botanical references.
              Recipes are developed or adapted for home kitchens and may include substitutions for
              dietary preferences. Health claims are summarised in{" "}
              <Link to="/health-benefits" className="text-primary underline underline-offset-2">
                health benefits
              </Link>
              , and the story behind the plants is told in{" "}
              <Link to="/history" className="text-primary underline underline-offset-2">
                the history of Brassica cultivation
              </Link>
              . Spotted something wrong or out of date?{" "}
              <a href={FEEDBACK_URL} className="text-primary underline underline-offset-2">
                Send a correction
              </a>
              .
            </p>
          </div>

          <div className="rounded-2xl border border-border/60 bg-card p-6">
            <h2 className="font-display text-xl font-semibold text-foreground">
              Disclaimer &amp; credits
            </h2>
            <p className="mt-2 text-sm leading-relaxed">
              Nothing here is medical advice. Photographs are used under the Pexels and Unsplash
              licences; see the{" "}
              <Link to="/credits" className="text-primary underline underline-offset-2">
                full credits and disclaimer
              </Link>
              .
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/vegetables"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Browse vegetables
            </Link>
            <Link
              to="/recipes"
              className="inline-flex items-center gap-2 rounded-xl border border-input bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              Explore recipes
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/health-benefits"
              className="inline-flex items-center gap-2 rounded-xl border border-input bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              Health benefits
            </Link>
            <Link
              to="/seasonal-calendar"
              className="inline-flex items-center gap-2 rounded-xl border border-input bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              Seasonal calendar
            </Link>
          </div>
        </div>
      </section>

      <ExploreLinks
        items={[
          {
            to: "/growing-guide",
            title: "Grow your own",
            description: "Soil, spacing and pests for every Brassica.",
          },
          {
            to: "/history",
            title: "Read the history",
            description: "How one plant family became a world of vegetables.",
          },
          {
            to: "/credits",
            title: "Credits & disclaimer",
            description: "Image credits and what this site is and isn't.",
          },
        ]}
      />
    </div>
  );
}
