import { Link } from "@tanstack/react-router";
import { Calendar, Globe } from "lucide-react";
import type { Vegetable } from "@/data/vegetables";

interface VegetableCardProps {
  vegetable: Vegetable;
}

const monthNames = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function formatPeakMonths(months: number[]): string {
  if (months.length === 0) return "Year-round";
  const names = months.map((m) => monthNames[m]);
  if (names.length <= 3) return names.join(" · ");
  return `${names[0]} – ${names[names.length - 1]}`;
}

export function VegetableCard({ vegetable }: VegetableCardProps) {
  const currentMonth = new Date().getMonth();
  const isInSeason = vegetable.seasonality.northern.includes(currentMonth);

  return (
    <Link
      to="/vegetables/$slug"
      params={{ slug: vegetable.slug }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={vegetable.image}
          alt={vegetable.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-sage/15 px-2.5 py-1 text-xs font-medium text-moss">
            <Globe className="h-3 w-3" aria-hidden="true" />
            {vegetable.origin}
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
              isInSeason
                ? "bg-sage/20 text-moss"
                : "bg-muted text-muted-foreground"
            }`}
          >
            <Calendar className="h-3 w-3" aria-hidden="true" />
            {isInSeason ? "In season now" : formatPeakMonths(vegetable.seasonality.northern)}
          </span>
        </div>
        <h3 className="font-display text-xl font-semibold text-foreground transition-colors group-hover:text-primary">
          {vegetable.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
          {vegetable.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {vegetable.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
