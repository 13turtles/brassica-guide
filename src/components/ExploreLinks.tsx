import { Link, type LinkProps } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export interface ExploreItem {
  to: LinkProps["to"];
  title: string;
  description: string;
}

/** A "keep exploring" strip that links a page to related sections of the site. */
export function ExploreLinks({
  items,
  heading = "Keep exploring",
}: {
  items: ExploreItem[];
  heading?: string;
}) {
  return (
    <section
      aria-labelledby="explore-heading"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <h2 id="explore-heading" className="font-display text-2xl font-semibold text-foreground">
        {heading}
      </h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.title}>
            <Link
              to={item.to}
              className="group flex h-full items-start justify-between gap-4 rounded-2xl border border-border/60 bg-card p-5 transition-colors hover:bg-accent"
            >
              <div>
                <h3 className="font-display font-semibold text-foreground group-hover:text-primary">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
              </div>
              <ArrowRight
                className="mt-1 h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
