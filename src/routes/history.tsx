import { createFileRoute } from "@tanstack/react-router";
import { LinkedText } from "@/lib/linkify";
import { ExploreLinks } from "@/components/ExploreLinks";
import { HeroSection } from "@/components/HeroSection";
import { Globe, Scroll } from "lucide-react";
import { pageUrl } from "@/lib/site";
import { vegetables } from "@/data/vegetables";
import { breadcrumbSchema, ldScript } from "@/lib/structured-data";

export const Route = createFileRoute("/history")({
  head: () => ({
    meta: [
      { title: "Cultivation History - Brassica" },
      {
        name: "description",
        content:
          "The story of Brassicaceae vegetables from ancient wild mustards to global kitchen staples.",
      },
      { property: "og:title", content: "Cultivation History - Brassica" },
      {
        property: "og:description",
        content:
          "The story of Brassicaceae vegetables from ancient wild mustards to global kitchen staples.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl("/history") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: pageUrl("/history") }],
    scripts: [ldScript(breadcrumbSchema([{ name: "History", path: "/history" }]))],
  }),
  component: History,
});

const timeline = [
  {
    era: "Ancient origins",
    time: "~4,000 years ago",
    description:
      "Wild mustard-like plants grow around the Mediterranean and Central Asia. Early farmers begin selecting for larger leaves, roots, and flower buds, the ancestors of cabbage, kale, turnips, and broccoli.",
  },
  {
    era: "Roman empire",
    time: "~2,000 years ago",
    description:
      "Romans cultivate turnips, cabbage, and wild rocket. Broccoli-like vegetables appear in Italy, while radishes are prized in Egypt and Asia.",
  },
  {
    era: "Medieval Europe",
    time: "500–1500 CE",
    description:
      "Cabbage, kale, and turnips become winter staples across Northern Europe. Brussels sprouts emerge near Belgium. Fermentation preserves nutrients through long winters.",
  },
  {
    era: "Asian diversification",
    time: "~1,000 years ago",
    description:
      "Chinese farmers develop bok choy, napa cabbage, and daikon radish. Kimchi, pickled vegetables, and stir-fry traditions take root across East Asia.",
  },
  {
    era: "Global spread",
    time: "1500–1900 CE",
    description:
      "Trade, colonization, and migration spread Brassicas worldwide. Cauliflower and broccoli reach North America with European settlers; Asian varieties travel with diaspora communities.",
  },
  {
    era: "Modern revival",
    time: "1900s–today",
    description:
      "Kale re-emerges as a 'superfood,' heirloom varieties are rediscovered, and global cuisines continue to celebrate the diversity of turnips, radishes, and leafy Brassicas.",
  },
];

function History() {
  return (
    <div>
      <HeroSection
        title="A history written in gardens"
        subtitle="From wild Mediterranean mustards to the global dinner table: how humans shaped the Brassicaceae family over thousands of years."
      />

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="relative space-y-10 before:absolute before:left-4 before:top-0 before:h-full before:w-px before:bg-border md:before:left-1/2 md:before:-translate-x-1/2">
          {timeline.map((event, index) => (
            <div
              key={event.era}
              className={`relative flex flex-col gap-4 md:flex-row md:items-center ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="flex-1 md:text-right">
                <h3 className="font-display text-xl font-semibold text-foreground md:hidden">
                  {event.era}
                </h3>
              </div>

              <div className="absolute left-4 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-border/60 bg-card shadow-sm md:left-1/2">
                <Scroll className="h-4 w-4 text-primary" aria-hidden="true" />
              </div>

              <div className="flex-1 pl-12 md:pl-0">
                <span className="inline-block rounded-full bg-sage/15 px-2.5 py-1 text-xs font-medium text-moss">
                  {event.time}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
                  {event.era}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  <LinkedText text={event.description} />
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-card/50 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 inline-flex rounded-xl bg-terracotta/10 p-3">
            <Globe className="h-6 w-6 text-terracotta" aria-hidden="true" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-foreground">
            Why Brassicas matter
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Brassicaceae is one of the most important plant families for human nutrition. Its
            members feed billions, adapt to nearly every climate, and carry deep cultural
            significance: from Korean kimchi to Ethiopian stews, from Indian mooli to French navet.
            Understanding their history helps us appreciate their future on our plates.
          </p>
        </div>
      </section>

      <ExploreLinks
        items={[
          {
            to: "/vegetables",
            title: "Meet the vegetables",
            description: `${vegetables.length} profiles, from everyday cabbage to wasabi.`,
          },
          {
            to: "/growing-guide",
            title: "Grow your own",
            description: "Soil, spacing and pests for every Brassica.",
          },
          {
            to: "/recipes",
            title: "Cook the history",
            description: "Global dishes built on these vegetables.",
          },
        ]}
      />
    </div>
  );
}
