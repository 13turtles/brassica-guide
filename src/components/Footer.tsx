import { Link } from "@tanstack/react-router";
import { Leaf, Heart } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border/60 bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2 text-foreground">
            <Leaf className="h-5 w-5 text-primary" aria-hidden="true" />
            <span className="font-display text-lg font-semibold tracking-tight">Brassica</span>
          </div>

          <p className="text-center text-sm text-muted-foreground">
            A global guide to Brassicaceae vegetables — benefits, seasonality, recipes, and history.
          </p>

          <p className="flex items-center gap-1 text-sm text-muted-foreground">
            Made with <Heart className="h-4 w-4 fill-primary text-primary" aria-hidden="true" /> for
            curious cooks & gardeners · {currentYear}
          </p>
        </div>

        <p className="mt-8 border-t border-border/60 pt-6 text-center text-xs text-muted-foreground">
          General information only — not medical advice.{" "}
          <Link to="/credits" className="underline underline-offset-2 hover:text-foreground">
            Credits &amp; disclaimer
          </Link>
        </p>
      </div>
    </footer>
  );
}
