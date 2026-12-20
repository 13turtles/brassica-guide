import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { LinkedText } from "@/lib/linkify";
import { ExploreLinks } from "@/components/ExploreLinks";
import { ArrowLeft, Clock, ChefHat, Users, Leaf } from "lucide-react";
import { getRecipeBySlug, recipes } from "@/data/recipes";
import { getVegetableBySlug, getVegetablesBySlugs } from "@/data/vegetables";
import type { Recipe } from "@/data/recipes";
import { pageUrl } from "@/lib/site";
import { breadcrumbSchema, ldScript, recipeSchema } from "@/lib/structured-data";

export const Route = createFileRoute("/recipes/$slug")({
  loader: ({ params }) => {
    const recipe = getRecipeBySlug(params.slug);
    if (!recipe) {
      throw notFound();
    }
    return { recipe };
  },
  head: ({ loaderData, params }) => {
    const recipe = loaderData?.recipe;
    const url = pageUrl(`/recipes/${params.slug}`);
    return {
      meta: recipe
        ? [
            { title: `${recipe.title} - Brassica` },
            {
              name: "description",
              content: recipe.description,
            },
            {
              property: "og:title",
              content: `${recipe.title} - Brassica`,
            },
            {
              property: "og:description",
              content: recipe.description,
            },
            { property: "og:type", content: "article" },
            { property: "og:url", content: url },
            { name: "twitter:card", content: "summary_large_image" },
          ]
        : [{ title: "Not found - Brassica" }, { name: "robots", content: "noindex" }],
      links: recipe ? [{ rel: "canonical", href: url }] : [],
      scripts: recipe
        ? [
            ldScript(recipeSchema(recipe)),
            ldScript(
              breadcrumbSchema([
                { name: "Recipes", path: "/recipes" },
                { name: recipe.title, path: `/recipes/${recipe.slug}` },
              ]),
            ),
          ]
        : [],
    };
  },
  component: RecipeDetail,
});

function RecipeDetail() {
  const { recipe } = Route.useLoaderData() as { recipe: Recipe };
  const relatedVegetables = getVegetablesBySlugs(
    recipe.relatedVegetableSlugs
      .map((slug) => getVegetableBySlug(slug))
      .filter((v): v is NonNullable<ReturnType<typeof getVegetableBySlug>> => Boolean(v))
      .map((v) => v.slug),
  );
  const relatedRecipes = recipes
    .filter(
      (r) =>
        r.slug !== recipe.slug &&
        r.relatedVegetableSlugs.some((slug) => recipe.relatedVegetableSlugs.includes(slug)),
    )
    .slice(0, 3);

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-sage/10 px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/recipes"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to recipes
          </Link>
          <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-medium uppercase tracking-wide text-primary">
                {recipe.cuisine}
              </p>
              <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                {recipe.title}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                <LinkedText text={recipe.description} />
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 font-medium text-foreground">
                  <Clock className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  {recipe.time}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 font-medium text-foreground">
                  <ChefHat className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  {recipe.difficulty}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 font-medium text-foreground">
                  <Users className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  {recipe.servings} servings
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {recipe.dietaryTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-sage/15 px-2.5 py-1 text-xs font-medium text-moss"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-border/60 shadow-sm">
              <img
                src={recipe.image}
                alt={recipe.title}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="rounded-2xl border border-border/60 bg-card p-6 lg:col-span-1">
            <h2 className="font-display text-xl font-semibold text-foreground">Ingredients</h2>
            <ul className="mt-5 space-y-3">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>
                    <span className="font-medium text-foreground">{ingredient.amount}</span>{" "}
                    <span className="text-muted-foreground">{ingredient.item}</span>
                  </span>
                </li>
              ))}
            </ul>

            {recipe.tips && recipe.tips.length > 0 && (
              <div className="mt-8 rounded-xl bg-sand/20 p-4">
                <div className="mb-2 flex items-center gap-2">
                  <Leaf className="h-4 w-4 text-moss" aria-hidden="true" />
                  <h3 className="font-display text-sm font-semibold text-foreground">
                    Chef's tips
                  </h3>
                </div>
                <ul className="space-y-2">
                  {recipe.tips.map((tip, index) => (
                    <li key={index} className="text-sm text-muted-foreground">
                      <LinkedText text={tip} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-display text-xl font-semibold text-foreground">Instructions</h2>
            <ol className="mt-5 space-y-6">
              {recipe.steps.map((step, index) => (
                <li key={index} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                    {index + 1}
                  </span>
                  <div>
                    {step.title && (
                      <h3 className="font-display font-semibold text-foreground">{step.title}</h3>
                    )}
                    <p className="text-muted-foreground">{step.instruction}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {relatedVegetables.length > 0 && (
        <section className="bg-card/50 px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-display text-2xl font-semibold text-foreground">
              Featured vegetables
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedVegetables.map((vegetable) => (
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
                    className="h-16 w-16 rounded-xl object-cover"
                  />
                  <div>
                    <h3 className="font-display font-semibold text-foreground group-hover:text-primary">
                      {vegetable.name}
                    </h3>
                    <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
                      {vegetable.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {relatedRecipes.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-semibold text-foreground">
            More recipes like this
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedRecipes.map((r) => (
              <Link
                key={r.slug}
                to="/recipes/$slug"
                params={{ slug: r.slug }}
                className="group overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={r.image}
                    alt={r.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-display font-semibold text-foreground group-hover:text-primary">
                    {r.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {r.cuisine} · {r.time}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <ExploreLinks
        items={[
          {
            to: "/seasonal-calendar",
            title: "What's in season for you?",
            description: "Cook with vegetables at their peak where you live.",
          },
          {
            to: "/health-benefits",
            title: "Cooking for nutrition",
            description: "Preparation tips that keep vitamins and glucosinolates.",
          },
          {
            to: "/vegetables",
            title: "Browse all vegetables",
            description: "Profiles, varieties, buying and storage tips.",
          },
        ]}
      />
    </div>
  );
}
