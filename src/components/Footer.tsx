import { Link, type LinkProps } from "@tanstack/react-router";
import { Leaf, Heart } from "lucide-react";
import { BUILD_YEAR } from "@/lib/site";

const footerLinks: { to: LinkProps["to"]; label: string }[] = [
  { to: "/vegetables", label: "Vegetables" },
  { to: "/recipes", label: "Recipes" },
  { to: "/seasonal-calendar", label: "Seasonal calendar" },
  { to: "/health-benefits", label: "Health benefits" },
  { to: "/growing-guide", label: "Growing guide" },
  { to: "/history", label: "History" },
  { to: "/about", label: "About" },
  { to: "/credits", label: "Credits & disclaimer" },
];

export function Footer() {
  return (
    <footer className="w-full border-t border-border/60 bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2 text-foreground">
            <Leaf className="h-5 w-5 text-primary" aria-hidden="true" />
            <span className="font-display text-lg font-semibold tracking-tight">Brassica</span>
          </div>

          <p className="text-center text-sm text-muted-foreground">
            A global guide to Brassicaceae vegetables: benefits, seasonality, recipes, and history.
          </p>

          <p className="flex items-center gap-1 text-sm text-muted-foreground">
            Made with <Heart className="h-4 w-4 fill-primary text-primary" aria-hidden="true" /> for
            curious cooks & gardeners · {BUILD_YEAR}
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-border/60 pt-6 text-sm text-muted-foreground"
        >
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="underline-offset-2 hover:text-foreground hover:underline"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://github.com/13turtles/brassica-guide/issues/new/choose"
            className="underline-offset-2 hover:text-foreground hover:underline"
          >
            Feedback &amp; corrections
          </a>
        </nav>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          General information only, not medical advice.
        </p>
      </div>
    </footer>
  );
}
