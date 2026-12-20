import { createFileRoute, Link } from "@tanstack/react-router";
import { HeroSection } from "@/components/HeroSection";
import { HealthDisclaimer } from "@/components/HealthDisclaimer";
import { imageCredits } from "@/data/credits";
import { pageUrl } from "@/lib/site";

const TITLE = "Credits & Disclaimer — Brassica";
const DESCRIPTION = "Image credits, sources and the health disclaimer for the Brassica guide.";

export const Route = createFileRoute("/credits")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl("/credits") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: pageUrl("/credits") }],
  }),
  component: Credits,
});

function Credits() {
  return (
    <>
      <HeroSection
        title="Credits & disclaimer"
        subtitle="Where the images come from, and what this site is and isn't."
      />
      <section className="mx-auto max-w-3xl space-y-10 px-4 py-16 sm:px-6 lg:px-8">
        <div>
          <h2 className="font-display text-2xl font-semibold text-foreground">Disclaimer</h2>
          <HealthDisclaimer className="mt-4" />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Information about nutrition, health benefits and cultivation is provided in good faith
            but without warranty. If you spot an error, please{" "}
            <a
              className="underline underline-offset-2 hover:text-foreground"
              href="https://github.com/13turtles/brassica-guide/issues/new/choose"
            >
              open an issue
            </a>
            .
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl font-semibold text-foreground">Image credits</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Most photographs are free to use under the{" "}
            <a
              className="underline underline-offset-2 hover:text-foreground"
              href="https://www.pexels.com/license/"
            >
              Pexels
            </a>{" "}
            and{" "}
            <a
              className="underline underline-offset-2 hover:text-foreground"
              href="https://unsplash.com/license"
            >
              Unsplash
            </a>{" "}
            licences. Thank you to the photographers. Images labelled "AI-generated illustration"
            were created with an AI image model: they illustrate the produce but are not photographs
            of it.
          </p>
          <ul className="mt-6 divide-y divide-border/60 rounded-2xl border border-border/60 bg-card">
            {imageCredits.map((c) => (
              <li
                key={c.file}
                className="flex flex-col gap-1 px-4 py-3 text-sm sm:flex-row sm:justify-between"
              >
                <span className="font-medium text-foreground">{c.subject}</span>
                <span className="text-muted-foreground">
                  {c.ai ? null : (c.photographer ?? "Photographer to be added")}
                  {c.ai ? null : " · "}
                  {c.source && c.url ? (
                    <a className="underline underline-offset-2 hover:text-foreground" href={c.url}>
                      {c.source}
                    </a>
                  ) : (
                    (c.source ?? "Source to be confirmed")
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <Link to="/about" className="text-sm text-primary underline underline-offset-2">
          ← About this site
        </Link>
      </section>
    </>
  );
}
