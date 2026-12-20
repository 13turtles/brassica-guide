import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Heart,
  Leaf,
  ShieldCheck,
  Sparkles,
  Bone,
  Salad,
  FlaskConical,
  HelpCircle,
} from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import {
  practicalBenefits,
  nutrientProfiles,
  preparationNotes,
  healthFaqs,
} from "@/data/health";
import { getVegetableBySlug } from "@/data/vegetables";

const benefitIcons = [Salad, ShieldCheck, Heart, Bone, Sparkles, Leaf];

const PAGE_TITLE = "Health Benefits of Brassica Vegetables — Brassica";
const PAGE_DESCRIPTION =
  "Why Brassicaceae vegetables are worth eating: digestion, immunity, heart and bone health, plus a nutrient deep-dive on sulforaphane, vitamin C, K1, folate and fibre.";

const medicalWebPageSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  name: "Health Benefits of Brassica Vegetables",
  headline: "Health Benefits of Brassica Vegetables",
  description: PAGE_DESCRIPTION,
  url: "/health-benefits",
  inLanguage: "en",
  audience: { "@type": "Audience", audienceType: "General public" },
  medicalAudience: {
    "@type": "MedicalAudience",
    audienceType: "Patient",
  },
  specialty: {
    "@type": "MedicalSpecialty",
    name: "Diet, nutrition and preventive health",
  },
  about: nutrientProfiles.map((nutrient) => ({
    "@type": "Substance",
    name: nutrient.name,
    description: nutrient.whatItIs,
  })),
  mainContentOfPage: {
    "@type": "WebPageElement",
    about: practicalBenefits.map((benefit) => ({
      "@type": "Thing",
      name: benefit.title,
      description: benefit.summary,
    })),
  },
  lastReviewed: "2026-07-28",
  isPartOf: {
    "@type": "WebSite",
    name: "Brassica",
    url: "/",
  },
};

const faqPageSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: healthFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "/" },
    {
      "@type": "ListItem",
      position: 2,
      name: "Health benefits",
      item: "/health-benefits",
    },
  ],
};

export const Route = createFileRoute("/health-benefits")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      {
        property: "og:description",
        content:
          "Practical health benefits and a nutrient-by-nutrient deep-dive across the Brassicaceae family, with the vegetables that lead in each.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://brassica-bites-guide.lovable.app/health-benefits" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "article:section", content: "Nutrition" },
    ],
    links: [
      { rel: "canonical", href: "https://brassica-bites-guide.lovable.app/health-benefits" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(medicalWebPageSchema),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(faqPageSchema),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumbSchema),
      },
    ],
  }),
  component: HealthBenefitsPage,
});

function VegetableChips({ slugs }: { slugs: string[] }) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {slugs.map((slug) => {
        const vegetable = getVegetableBySlug(slug);
        if (!vegetable) return null;
        return (
          <Link
            key={slug}
            to="/vegetables/$slug"
            params={{ slug }}
            className="inline-flex items-center rounded-full bg-sage/15 px-3 py-1 text-xs font-medium text-moss transition-colors hover:bg-sage/25"
          >
            {vegetable.name}
          </Link>
        );
      })}
    </div>
  );
}

function HealthBenefitsPage() {
  return (
    <div>
      <HeroSection
        title="Why eat Brassicas"
        subtitle="No other vegetable family packs this combination of fibre, vitamin C, vitamin K and sulphur compounds. Here is what that actually does for you — and how to cook so it survives the pan."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-semibold text-foreground">
          What they do for you
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Six everyday benefits, and the vegetables in this guide that lead on
          each one.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {practicalBenefits.map((benefit, index) => {
            const Icon = benefitIcons[index % benefitIcons.length];
            return (
              <article
                key={benefit.title}
                className="flex flex-col rounded-2xl border border-border/60 bg-card p-6"
              >
                <div className="mb-4 inline-flex w-fit rounded-xl bg-terracotta/10 p-3">
                  <Icon className="h-6 w-6 text-terracotta" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-foreground/80">
                  {benefit.summary}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {benefit.detail}
                </p>
                <VegetableChips slugs={benefit.leadVegetables} />
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-card/50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3">
            <FlaskConical className="h-6 w-6 text-moss" aria-hidden="true" />
            <h2 className="font-display text-3xl font-semibold text-foreground">
              The nutrient deep-dive
            </h2>
          </div>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Compound by compound: what it is, why it matters, and the cooking
            choice that decides how much of it reaches you.
          </p>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {nutrientProfiles.map((nutrient) => (
              <article
                key={nutrient.name}
                className="rounded-2xl border border-border/60 bg-card p-6"
              >
                <h3 className="font-display text-xl font-semibold text-foreground">
                  {nutrient.name}
                </h3>
                {nutrient.alias && (
                  <p className="mt-1 text-sm uppercase tracking-wide text-primary">
                    {nutrient.alias}
                  </p>
                )}
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="font-semibold text-foreground">What it is</dt>
                    <dd className="mt-1 leading-relaxed text-muted-foreground">
                      {nutrient.whatItIs}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground">
                      Why it matters
                    </dt>
                    <dd className="mt-1 leading-relaxed text-muted-foreground">
                      {nutrient.whyItMatters}
                    </dd>
                  </div>
                </dl>
                <p className="mt-4 rounded-xl bg-sand/30 p-4 text-sm leading-relaxed text-foreground/80">
                  <span className="font-semibold text-foreground">
                    Get more of it:{" "}
                  </span>
                  {nutrient.boostTip}
                </p>
                <VegetableChips slugs={nutrient.leadVegetables} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-semibold text-foreground">
          Cooking so the goodness survives
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Preparation changes the nutrient profile more than most people expect.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {preparationNotes.map((note) => (
            <li
              key={note.title}
              className="rounded-2xl border border-border/60 bg-card p-5"
            >
              <h3 className="font-display font-semibold text-foreground">
                {note.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {note.body}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-16">
          <div className="flex items-center gap-3">
            <HelpCircle className="h-6 w-6 text-moss" aria-hidden="true" />
            <h2 className="font-display text-3xl font-semibold text-foreground">
              Frequently asked questions
            </h2>
          </div>
          <dl className="mt-8 divide-y divide-border/60 overflow-hidden rounded-2xl border border-border/60 bg-card">
            {healthFaqs.map((faq) => (
              <div key={faq.question} className="p-6">
                <dt className="font-display text-lg font-semibold text-foreground">
                  {faq.question}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>



        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            to="/vegetables"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Browse the vegetables
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/recipes"
            className="inline-flex items-center gap-2 rounded-xl border border-input bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Find a recipe
          </Link>
        </div>

        <p className="mt-10 max-w-3xl text-xs leading-relaxed text-muted-foreground">
          This page is general nutrition information, not medical advice. If you
          take anticoagulants, manage a thyroid condition, or have specific
          dietary needs, speak with a healthcare professional before making
          large changes.
        </p>
      </section>
    </div>
  );
}
