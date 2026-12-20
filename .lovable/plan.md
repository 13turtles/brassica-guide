# Brassicaceae Reference Website — Plan

## Goal
Build a content-rich, SEO-friendly reference site covering Brassicaceae vegetables. The site will explain health benefits, seasonal availability, global recipes, cultivation history, growing tips, buying/storage guidance, and a variety comparison tool.

## Design Direction
- **Palette:** Terracotta & Sage — warm earthy terracotta (`#c4654a`) as the primary accent, soft sage (`#87a878`) for secondary highlights, warm sand/cream backgrounds, and deep moss green (`#4a6741`) for text emphasis.
- **Typography:** Space Grotesk for headings (modern, structured), DM Sans for body text (clean, readable).
- **Mood:** Organic, grounded, editorial food-magazine feel with plenty of whitespace and natural color blocking.
- **Layout approach:** Hero + card-grid landing page, then dedicated detail pages for each vegetable using a split/asymmetric editorial layout.

## Proposed Site Structure

### Global / Shared
- Persistent top navigation: Home, Vegetables, Seasonal Calendar, Recipes, Growing Guide, History, About.
- Shared footer with newsletter signup placeholder and source credits.
- Design tokens in `src/styles.css` mapped to the Terracotta & Sage palette.

### Routes (each a distinct page for SEO)
1. **Home (`/`)** — Hero with tagline, search/filter, featured vegetable cards, seasonal spotlight, quick-benefits strip.
2. **Vegetables Index (`/vegetables`)** — Filterable grid of all Brassicaceae vegetables with image, origin tag, peak-season badge, and short benefit blurb.
3. **Vegetable Detail (`/vegetables/$slug`)** — Per-vegetable page with:
   - Overview & taste/texture profile
   - Health benefits (sulforaphane, fiber, vitamins, etc.)
   - Seasonal availability chart by hemisphere
   - Global varieties (e.g. Japanese kabu turnips, French breakfast radishes, Indian mooli, Chinese lo bak)
   - Buying & storage tips
   - Related recipes
   - Cultivation history snippet
4. **Seasonal Calendar (`/seasonal-calendar`)** — Interactive month-by-month calendar showing which Brassicaceae are in peak season in Northern/Southern hemispheres.
5. **Recipes Index (`/recipes`)** — Filterable recipe cards by vegetable, cuisine, difficulty, dietary tags.
6. **Recipe Detail (`/recipes/$slug`)** — Full recipe with ingredients, steps, timing, servings, nutrition notes, and related vegetables.
7. **Growing Guide (`/growing-guide`)** — General Brassicaceae cultivation advice (soil, sun, spacing, pests, succession planting) plus links to per-vegetable tips.
8. **History (`/history`)** — Cultivation history timeline from ancient Mediterranean/Asian origins through global spread.
9. **About (`/about`)** — Project purpose, sourcing, and disclaimer.

## Content Coverage
All requested Brassicaceae vegetables, with explicit global focus:
- Turnips (global varieties: Japanese kabu, French navet, Indian mooli/shalgam, Chinese lo bak, American purple-top)
- Radishes (global varieties: French Breakfast, Daikon/Mooli, Korean mu, Watermelon radish, Black Spanish, Chinese red meat, Ethiopian)
- Brussels sprouts
- Cabbage (green, red, savoy, napa, bok choy)
- Broccoli
- Cauliflower (white, purple, romanesco)
- Kale
- Arugula / Rocket
- Horseradish
- Watercress
- Mustard greens

## Data Strategy
- Store vegetable and recipe content in static JSON/TS data files under `src/data/`.
- Use route loaders to pass data into detail pages.
- Images sourced from generated illustrations or public-domain food photography; generate hero/vegetable illustrations to match the Terracotta & Sage palette.
- No database required at launch; content is curated and version-controlled.

## Technical Implementation
- TanStack Start file-based routing: create route files matching the structure above.
- Tailwind CSS v4 with custom semantic tokens in `src/styles.css`.
- Google Fonts loaded via `<link>` in `src/routes/__root.tsx` head (Space Grotesk + DM Sans).
- Reusable components:
  - `VegetableCard`
  - `RecipeCard`
  - `SeasonalityChart`
  - `BenefitList`
  - `HeroSection`
  - `GlobalVarietyList`
- SEO: each route gets unique `head()` metadata (title, description, og:title, og:description, og:type, twitter:card).
- Responsive design with mobile-first Tailwind classes.

## First Build Milestone
1. Set up design tokens and fonts.
2. Build Home, Vegetables Index, and the first 3 Vegetable Detail pages (Turnips, Radishes, Broccoli) as proof of concept.
3. Add Seasonal Calendar and Recipes Index.
4. Populate remaining vegetable detail pages and recipe pages.
5. Add Growing Guide, History, and About.
6. Final review, SEO pass, and responsive check.

## Open Questions Before Implementation
- Should recipe pages be fully detailed with ingredients/steps from the start, or can the first milestone show a curated list linking to external sources?
- Do you want auto-generated illustrations for each vegetable, or should we start with placeholder images and generate later?
- Should the site default to Northern Hemisphere seasonality with a toggle for Southern Hemisphere, or show both side-by-side?