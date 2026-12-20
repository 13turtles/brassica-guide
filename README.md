# Brassica — The Brassicaceae Vegetable Guide

A static reference site about Brassicaceae vegetables (turnips, radishes, broccoli, kale, …):
health benefits, seasonal availability by region, recipes, growing tips and cultivation history.

Built with [TanStack Start](https://tanstack.com/start) (prerendered to static HTML),
React 19, TypeScript and Tailwind CSS v4.

## Development

Requires Node.js 22+.

```sh
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run lint
```

## Production build

```sh
npm run build      # static site in dist/client
npm run preview
```

Two environment variables control deployment-specific URLs (see `src/lib/site.ts`):

| Variable        | Example                                      | Purpose                                      |
| --------------- | -------------------------------------------- | -------------------------------------------- |
| `BASE_PATH`     | `/brassica-guide/`                          | Sub-path the site is served from (default `/`) |
| `VITE_SITE_URL` | `https://<user>.github.io/brassica-guide`   | Absolute URL for canonical links, og:url, sitemap |

To preview exactly what GitHub Pages will serve:

```sh
BASE_PATH=/brassica-guide/ npm run build && BASE_PATH=/brassica-guide/ npm run preview
```

## Deploying to GitHub Pages

1. Push to GitHub and, under **Settings → Pages**, set **Source** to **GitHub Actions**.
2. Pull requests run typecheck, lint and build (the required `build` check). Pushes to `main` additionally
   deploy via `.github/workflows/deploy.yml`, building with `BASE_PATH=/<repo>/` and publishing `dist/client`.

`main` is protected: changes go in via pull request only.

For a custom domain or a `<user>.github.io` repository, set `BASE_PATH: /` and
`VITE_SITE_URL` to the domain in the workflow (and add a `public/CNAME` file for a custom domain).

## Content

Vegetables, recipes, regions and health data live in `src/data/`. Photos are in
`src/assets/photos/` (sourced from Pexels and Unsplash, both free to use under their licences).
