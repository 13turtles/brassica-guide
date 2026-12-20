# Project notes

- Static site (TanStack Start, prerendered) deployed to GitHub Pages — see `README.md`.
- Deployment-specific URLs come from `BASE_PATH` / `VITE_SITE_URL` (`src/lib/site.ts`); never hard-code a domain.
- Routes live in `src/routes/` (file-based); `src/routeTree.gen.ts` is generated — don't edit it by hand.
- Run `npm run typecheck && npm run lint` before committing.
