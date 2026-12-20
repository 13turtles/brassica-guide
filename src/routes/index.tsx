import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Leaf, Calendar, BookOpen, HeartPulse } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { VegetableCard } from "@/components/VegetableCard";
import { RecipeCard } from "@/components/RecipeCard";
import { vegetables } from "@/data/vegetables";
import { recipes } from "@/data/recipes";
import { practicalBenefits } from "@/data/health";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Brassica — The Brassicaceae Vegetable Guide" },
      {
        name: "description",
        content:
          "Explore Brassicaceae vegetables from around the world: benefits, seasonal availability, recipes, and cultivation history for turnips, radishes, broccoli, kale, and more.",
      },
      {
        property: "og:title",
        content: "Brassica — The Brassicaceae Vegetable Guide",
      },
      {
        property: "og:description",
        content:
          "Explore Brassicaceae vegetables from around the world: benefits, seasonal availability, recipes, and cultivation history for turnips, radishes, broccoli, kale, and more.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://brassica-bites-guide.lovable.app/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "https://brassica-bites-guide.lovable.app/" },
    ],
  }),
  component: Index,
});

function Index() {
  const featuredVegetables = vegetables.slice(0, 4);
  const featuredRecipes = recipes.slice(0, 3);

  return (
    <div>
      <HeroSection
        title="Discover the world of Brassicaceae"
        subtitle="From Japanese kabu turnips to Ethiopian radishes — explore health benefits, seasonal availability, global recipes, and the cultivation history of nature's most flavorful vegetable family."
      >
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/vegetables"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Browse vegetables
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/seasonal-calendar"
            className="inline-flex items-center gap-2 rounded-xl border border-input bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Seasonal calendar
          </Link>
        </div>
      </HeroSection>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-2xl border border-border/60 bg-card p-6">
            <div className="mb-4 inline-flex rounded-xl bg-sage/15 p-3">
              <Leaf className="h-6 w-6 text-moss" aria-hidden="true" />
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground">
              24 Vegetables
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              From everyday broccoli to wasabi, romanesco and global varieties of
              turnips and radishes, each with deep-dive profiles.
            </p>
          </div>
          <div className="rounded-2xl border border-border/60 bg-card p-6">
            <div className="mb-4 inline-flex rounded-xl bg-terracotta/10 p-3">
              <Calendar className="h-6 w-6 text-terracotta" aria-hidden="true" />
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground">
              Seasonal by Hemisphere
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Know what's in season where you live, with month-by-month
              availability for Northern and Southern hemispheres.
            </p>
          </div>
          <div className="rounded-2xl border border-border/60 bg-card p-6">
            <div className="mb-4 inline-flex rounded-xl bg-sand/30 p-3">
              <BookOpen className="h-6 w-6 text-moss" aria-hidden="true" />
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground">
              Recipes & History
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Global recipes, growing guidance, and the cultivation stories that
              shaped these vegetables.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-sage/10 via-background to-terracotta/5 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center">
            <div>
              <p className="text-sm font-medium uppercase tracking-wide text-primary">
                Why Brassicas
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-foreground">
                The most nutrient-dense family on the plate
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Fibre, vitamin C, vitamin K and the sulphur compounds unique to
                this family — plus the cooking choices that decide how much of
                it actually reaches you.
              </p>
              <Link
                to="/health-benefits"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Explore health benefits
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {practicalBenefits.slice(0, 4).map((benefit) => (
                <li
                  key={benefit.title}
                  className="rounded-2xl border border-border/60 bg-card p-5"
                >
                  <div className="mb-3 inline-flex rounded-xl bg-terracotta/10 p-2.5">
                    <HeartPulse
                      className="h-5 w-5 text-terracotta"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display font-semibold text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    {benefit.summary}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-card/50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-semibold text-foreground">
                Featured vegetables
              </h2>
              <p className="mt-2 text-muted-foreground">
                Start exploring the most versatile members of the family.
              </p>
            </div>
            <Link
              to="/vegetables"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              View all vegetables
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredVegetables.map((vegetable) => (
              <VegetableCard key={vegetable.slug} vegetable={vegetable} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-semibold text-foreground">
              Featured recipes
            </h2>
            <p className="mt-2 text-muted-foreground">
              Global dishes that put Brassicas at the center of the plate.
            </p>
          </div>
          <Link
            to="/recipes"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            View all recipes
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredRecipes.map((recipe) => (
            <RecipeCard key={recipe.slug} recipe={recipe} />
          ))}
        </div>
      </section>
    </div>
  );
}
