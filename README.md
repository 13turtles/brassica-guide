# Brassica — The Brassicaceae Vegetable Guide

A free, ad-free reference guide to the cabbage family: 24 vegetables from turnips and radishes to
kale, kohlrabi and wasabi, with health notes, regional seasonality, recipes, growing tips and
cultivation history.

**Live site: <https://13turtles.github.io/brassica-guide/>**

## What's on the site

- **Vegetables** — profiles with taste, varieties, buying and storage tips, and history
- **Seasonal calendar** — what's at its peak, month by month, for five climate regions
- **Recipes** — dishes from around the world, linked to the vegetables they use
- **Health benefits** — nutrients, preparation tips and an FAQ (general information, not medical advice)
- **Growing guide** and **history** of Brassica cultivation
- Light and dark mode, keyboard-friendly navigation, no tracking or cookies

## Contributing and feedback

Feedback is very welcome, and it all happens through
**[issues](https://github.com/13turtles/brassica-guide/issues/new/choose)**. Anyone can open one:

| You want to…                                                               | Use                                                                              |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Point out something inaccurate, outdated or missing (a source helps a lot) | **Content correction**                                                           |
| Report something broken: layout, links, images, a page that won't load     | **Bug report**                                                                   |
| Suggest a vegetable, recipe, feature or improvement                        | A blank issue                                                                    |
| Report a security problem                                                  | **Security → Report a vulnerability** (private, please don't use a public issue) |

Pull requests are opened by the maintainer only, so please don't send one: describe the change in
an issue instead and it will be picked up from there. Say which page you mean and, for factual
changes, where the information comes from.

## Running it locally

Requires Node.js 22 or newer.

```sh
npm install
npm run dev        # http://localhost:3000
```

| Script               | What it does                                                             |
| -------------------- | ------------------------------------------------------------------------ |
| `npm run dev`        | Dev server with hot reload                                               |
| `npm run build`      | Static production build in `dist/client`                                 |
| `npm run preview`    | Serve the production build locally                                       |
| `npm run typecheck`  | TypeScript check                                                         |
| `npm run lint`       | ESLint                                                                   |
| `npm run format`     | Prettier                                                                 |
| `npm run test:smoke` | Check the built site: pages, metadata, links, images (run after `build`) |

## How it's built

[TanStack Start](https://tanstack.com/start) (React 19, TypeScript) prerendered to plain static
HTML, with Tailwind CSS v4. There is no server and no database.

```text
src/
  routes/       one file per page (file-based routing); the sitemap is generated here too
  components/   shared UI: header, footer, cards, charts, disclaimer, theme toggle
  data/         all content: vegetables, recipes, regions, health text, image credits
  assets/       images (WebP) — imported by the data files
  lib/site.ts   base path and absolute URLs
scripts/        smoke-test.mjs
```

Content lives in `src/data/`. Adding a vegetable or recipe means adding an entry there plus an image
in `src/assets/` (and its entry in `credits.ts`); the pages, sitemap and links follow automatically.

## Deployment

The site is hosted on GitHub Pages. `main` is protected, so changes arrive through a pull request.
CI (`.github/workflows/deploy.yml`) runs typecheck, lint, build and the smoke test on every PR,
and publishes the site when a change is merged to `main`. Dependabot proposes dependency updates
on Mondays.

Two build-time variables set deployment-specific URLs (see `src/lib/site.ts`); CI sets them
automatically for the project site:

| Variable        | Example                                      | Purpose                                                           |
| --------------- | -------------------------------------------- | ----------------------------------------------------------------- |
| `BASE_PATH`     | `/brassica-guide/`                           | Sub-path the site is served from (default `/`)                    |
| `VITE_SITE_URL` | `https://13turtles.github.io/brassica-guide` | Absolute URL for canonical links, social previews and the sitemap |

To preview exactly what GitHub Pages serves:

```sh
BASE_PATH=/brassica-guide/ npm run build && BASE_PATH=/brassica-guide/ npm run preview
```

## Licence

The **source code** is released under the [MIT License](LICENSE).

This does not cover the site's **content** (vegetable, recipe and health text) or its **images**.
Photos remain under their original Pexels and Unsplash licences, and AI-generated illustrations are
labelled as such. Please ask via an issue before reusing the content.

## Credits

Photographs come from [Pexels](https://www.pexels.com/license/) and
[Unsplash](https://unsplash.com/license); some illustrations are AI-generated and labelled as such.
Full credits are on the site's [Credits & disclaimer](https://13turtles.github.io/brassica-guide/credits/) page.

The health information is general and educational. It is not medical advice.
