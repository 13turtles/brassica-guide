/**
 * Deployment-dependent URLs, all driven by build-time env vars so the same code
 * works on localhost, a GitHub Pages project site, or a custom domain.
 *
 *   BASE_PATH      Path the site is served under, e.g. "/brassica-guide/" (default "/").
 *   VITE_SITE_URL  Absolute public URL incl. base path, e.g.
 *                  "https://<user>.github.io/brassica-guide". Used for canonical /
 *                  og:url / sitemap. If unset, those fall back to site-relative paths.
 */

/** Base path without trailing slash: "" at the domain root, "/repo" otherwise. */
export const BASE_PATH = import.meta.env.BASE_URL.replace(/\/+$/, "");

const SITE_URL = ((import.meta.env.VITE_SITE_URL as string | undefined) ?? "").replace(/\/+$/, "");

/** Absolute (or site-relative, if VITE_SITE_URL is unset) URL for a route path. */
export function pageUrl(path: string): string {
  const clean = path === "/" ? "" : path.replace(/\/+$/, "");
  // Trailing slash matches how GitHub Pages serves prerendered `/foo/index.html`.
  return `${SITE_URL || BASE_PATH}${clean}/`;
}

/** Absolute URL for a file in /public (favicon, og image, …). */
export function publicUrl(file: string): string {
  return `${SITE_URL || BASE_PATH}/${file.replace(/^\/+/, "")}`;
}

/**
 * Full URL for a bundled asset import (e.g. an image). Vite already prefixes these with
 * BASE_PATH, so only the origin of VITE_SITE_URL is added; site-relative if it is unset.
 */
export function assetUrl(assetPath: string): string {
  if (/^https?:\/\//.test(assetPath) || !SITE_URL) return assetPath;
  return `${new URL(SITE_URL).origin}${assetPath.startsWith("/") ? "" : "/"}${assetPath}`;
}

/** Year the site was built (injected by Vite, see vite.config.ts). */
declare const __BUILD_YEAR__: number;
export const BUILD_YEAR: number = __BUILD_YEAR__;
