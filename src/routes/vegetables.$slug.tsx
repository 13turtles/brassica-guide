import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { LinkedText } from "@/lib/linkify";
import { ExploreLinks } from "@/components/ExploreLinks";
import { pageUrl } from "@/lib/site";
import { breadcrumbSchema, ldScript, vegetableSchema } from "@/lib/structured-data";
import { ArrowLeft, ShoppingBasket, Snowflake, Sprout } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { HealthDisclaimer } from "@/components/HealthDisclaimer";
import { BenefitList } from "@/components/BenefitList";
import { SeasonalityChart } from "@/components/SeasonalityChart";
import { RecipeCard } from "@/components/RecipeCard";
import {
  getVegetableBySlug,
  getVegetablesBySlugs,
  vegetables,
  type Vegetable,
} from "@/data/vegetables";
import { getRecipesByVegetableSlug } from "@/data/recipes";

export const Route = createFileRoute("/vegetables/$slug")({
  loader: ({ params }) => {
    const vegetable = getVegetableBySlug(params.slug);
    if (!vegetable) {
      throw notFound();
    }
    return { vegetable };
  },
  head: ({ loaderData, params }) => {
    const vegetable = loaderData?.vegetable;
    const url = pageUrl(`/vegetables/${params.slug}`);
    return {
      meta: vegetable
        ? [
            { title: `${vegetable.name} - Brassica` },
            {
              name: "description",
              content: vegetable.description,
            },
            {
              property: "og:title",
              content: `${vegetable.name} - Brassica`,
            },
            {
              property: "og:description",
              content: vegetable.description,
            },
            { property: "og:type", content: "article" },
            { property: "og:url", content: url },
            { name: "twitter:card", content: "summary_large_image" },
          ]
        : [{ title: "Not found - Brassica" }, { name: "robots", content: "noindex" }],
      links: vegetable ? [{ rel: "canonical", href: url }] : [],
      scripts: vegetable
        ? [
            ldScript(vegetableSchema(vegetable)),
            ldScript(
              breadcrumbSchema([
                { name: "Vegetables", path: "/vegetables" },
                { name: vegetable.name, path: `/vegetables/${vegetable.slug}` },
              ]),
            ),
          ]
        : [],
    };
  },
  component: VegetableDetail,
});

function VegetableDetail() {
  const { vegetable } = Route.useLoaderData() as { vegetable: Vegetable };
  const relatedRecipes = getRecipesByVegetableSlug(vegetable.slug);
  const relatedVegetables = getVegetablesBySlugs(
    vegetables
      .filter((v) => v.slug !== vegetable.slug)
      .slice(0, 3)
      .map((v) => v.slug),
  );

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-sage/10 px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/vegetables"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to vegetables
          </Link>
          <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-medium uppercase tracking-wide text-primary">
                {vegetable.scientificName}
              </p>
              <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                {vegetable.name}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                {vegetable.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sage/15 px-3 py-1.5 text-sm font-medium text-moss">
                  <Sprout className="h-4 w-4" aria-hidden="true" />
                  {vegetable.origin}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-terracotta/10 px-3 py-1.5 text-sm font-medium text-terracotta">
                  <Snowflake className="h-4 w-4" aria-hidden="true" />
                  {vegetable.taste.split(";")[0]}
                </span>
              </div>
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-border/60 shadow-sm">
              <img
                src={vegetable.image}
                alt={vegetable.name}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl font-semibold text-foreground">Health benefits</h2>
            <div className="mt-6">
              <BenefitList benefits={vegetable.benefits} />
            </div>
          </div>
          <div>
            <SeasonalityChart seasonality={vegetable.seasonality} />
          </div>
        </div>
      </section>

      <section className="bg-card/50 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-2xl font-semibold text-foreground">Global varieties</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {vegetable.varieties.map((variety) => (
              <div key={variety.name} className="rounded-2xl border border-border/60 bg-card p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display font-semibold text-foreground">{variety.name}</h3>
                  <span className="shrink-0 rounded-full bg-sage/15 px-2 py-0.5 text-xs font-medium text-moss">
                    {variety.region}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{variety.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-border/60 bg-card p-6">
            <div className="mb-4 inline-flex rounded-xl bg-terracotta/10 p-3">
              <ShoppingBasket className="h-6 w-6 text-terracotta" aria-hidden="true" />
            </div>
            <h2 className="font-display text-xl font-semibold text-foreground">
              Buying & storage tips
            </h2>
            <div className="mt-4 space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-foreground">What to look for</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  <LinkedText text={vegetable.buyingTips} exclude={[vegetable.slug]} />
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">How to store</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  <LinkedText text={vegetable.storageTips} exclude={[vegetable.slug]} />
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border/60 bg-card p-6">
            <div className="mb-4 inline-flex rounded-xl bg-sand/30 p-3">
              <Sprout className="h-6 w-6 text-moss" aria-hidden="true" />
            </div>
            <h2 className="font-display text-xl font-semibold text-foreground">
              Cultivation history
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              <LinkedText text={vegetable.cultivationHistory} exclude={[vegetable.slug]} />
            </p>
          </div>
        </div>
        <HealthDisclaimer className="mt-10" />
      </section>

      {relatedRecipes.length > 0 && (
        <section className="bg-card/50 px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex items-end justify-between">
              <div>
                <h2 className="font-display text-2xl font-semibold text-foreground">
                  Recipes with {vegetable.name.toLowerCase()}
                </h2>
                <p className="mt-2 text-muted-foreground">
                  Global dishes that showcase this vegetable.
                </p>
              </div>
              <Link
                to="/recipes"
                className="hidden text-sm font-medium text-primary hover:underline sm:inline-flex"
              >
                All recipes
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedRecipes.map((recipe) => (
                <RecipeCard key={recipe.slug} recipe={recipe} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-semibold text-foreground">
          Explore more vegetables
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {relatedVegetables.map((v) => (
            <Link
              key={v.slug}
              to="/vegetables/$slug"
              params={{ slug: v.slug }}
              className="group flex items-center gap-4 rounded-2xl border border-border/60 bg-card p-4 transition-colors hover:bg-accent"
            >
              <img
                src={v.image}
                alt={v.name}
                loading="lazy"
                decoding="async"
                className="h-16 w-16 rounded-xl object-cover"
              />
              <div>
                <h3 className="font-display font-semibold text-foreground group-hover:text-primary">
                  {v.name}
                </h3>
                <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">{v.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <ExploreLinks
        items={[
          {
            to: "/seasonal-calendar",
            title: `Is ${vegetable.name.toLowerCase()} in season?`,
            description: "Peak months for your region, month by month.",
          },
          {
            to: "/growing-guide",
            title: "How to grow Brassicas",
            description: "Soil, spacing, pests and succession planting.",
          },
          {
            to: "/health-benefits",
            title: "The nutrition behind it",
            description: "Key nutrients and how to cook to keep them.",
          },
        ]}
      />
    </div>
  );
}
