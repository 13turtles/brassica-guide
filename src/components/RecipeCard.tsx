import { Link } from "@tanstack/react-router";
import { Clock, ChefHat, Users } from "lucide-react";
import type { Recipe } from "@/data/recipes";

interface RecipeCardProps {
  recipe: Recipe;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <Link
      to="/recipes/$slug"
      params={{ slug: recipe.slug }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
    >
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-terracotta/10 px-2.5 py-1 text-xs font-medium text-terracotta">
            {recipe.cuisine}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
            <Clock className="h-3 w-3" aria-hidden="true" />
            {recipe.time}
          </span>
        </div>
        <h3 className="font-display text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
          {recipe.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{recipe.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-border/60 pt-4 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <ChefHat className="h-3.5 w-3.5" aria-hidden="true" />
            {recipe.difficulty}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            {recipe.servings} servings
          </span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {recipe.dietaryTags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-sage/10 px-2 py-0.5 text-xs font-medium text-moss"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
