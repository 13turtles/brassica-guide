#!/usr/bin/env node
/**
 * Smoke test for the static build (dist/client). No dependencies, no server.
 *
 *   BASE_PATH=/brassica-guide/ npm run build && BASE_PATH=/brassica-guide/ npm run test:smoke
 *
 * Checks every page in the sitemap exists and has sound metadata, every internal link and
 * asset reference resolves to a real file, images have alt text, and nothing points at
 * leftover third-party hosts or removed branding.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, posix } from "node:path";

const DIST = "dist/client";
const BASE = ("/" + (process.env.BASE_PATH ?? "/").replace(/^\/+|\/+$/g, "") + "/").replace(
  "//",
  "/",
);
const errors = [];
const fail = (page, msg) => errors.push(`${page}: ${msg}`);

if (!existsSync(DIST)) {
  console.error(`Missing ${DIST} — run \`npm run build\` first.`);
  process.exit(1);
}

/** Map a URL path under BASE to a file in dist, or null if none exists. */
function resolveFile(urlPath) {
  if (!urlPath.startsWith(BASE)) return null;
  const rel = decodeURIComponent(urlPath.slice(BASE.length).split(/[?#]/)[0]);
  for (const c of [rel, posix.join(rel, "index.html"), rel + ".html"]) {
    const p = join(DIST, c);
    if (existsSync(p) && statSync(p).isFile()) return p;
  }
  return null;
}

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );
}

const pages = walk(DIST).filter((f) => f.endsWith("index.html") || f.endsWith("404.html"));
if (pages.length < 20) fail("build", `only ${pages.length} pages found, expected many more`);

// Sitemap: every <loc> must be a real page.
const sitemapPath = join(DIST, "sitemap.xml");
if (!existsSync(sitemapPath)) fail("sitemap.xml", "missing");
else {
  const locs = [...readFileSync(sitemapPath, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (m) => m[1],
  );
  if (locs.length < 20) fail("sitemap.xml", `only ${locs.length} URLs`);
  for (const loc of locs) {
    const path = loc.startsWith("http") ? new URL(loc).pathname : loc;
    if (!resolveFile(path.startsWith(BASE) ? path : BASE + path.replace(/^\//, ""))) {
      fail("sitemap.xml", `lists ${loc} but no such page was built`);
    }
  }
}
if (!existsSync(join(DIST, "404.html"))) fail("404.html", "missing (GitHub Pages fallback)");

const titles = new Map();
for (const file of pages) {
  const name = file.replace(DIST + "/", "");
  const html = readFileSync(file, "utf8");
  const is404 = name === "404.html";

  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim();
  if (!title) fail(name, "missing <title>");
  else if (!is404) {
    if (titles.has(title)) fail(name, `duplicate <title> "${title}" (also ${titles.get(title)})`);
    titles.set(title, name);
  }
  if (!/<html[^>]*\slang="/.test(html)) fail(name, "missing <html lang>");
  if (!/<meta name="description" content="[^"]{20,}"/.test(html))
    fail(name, "missing/short meta description");
  if (!/<meta name="viewport"/.test(html)) fail(name, "missing viewport meta");
  if (!is404 && !/<link rel="canonical" href="[^"]+"/.test(html))
    fail(name, "missing canonical link");
  const h1s = (html.match(/<h1[\s>]/g) ?? []).length;
  if (!is404 && h1s !== 1) fail(name, `expected exactly one <h1>, found ${h1s}`);
  if (!/<main[\s>]/.test(html)) fail(name, "missing <main> landmark");
  if (!/id="main"/.test(html) || !/href="#main"/.test(html))
    fail(name, "missing skip-to-content link");
  for (const ld of html.matchAll(
    /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
  )) {
    try {
      const json = ld[1].replace(/&quot;/g, '"');
      for (const m of json.matchAll(/"(?:url|item)":\s*"([^"]*)"/g)) {
        if (!/^https?:\/\//.test(m[1])) fail(name, `structured data has non-absolute URL: ${m[1]}`);
      }
    } catch {
      fail(name, "unreadable JSON-LD");
    }
  }
  if (/lovable/i.test(html)) fail(name, "contains leftover 'lovable' reference");

  for (const img of html.match(/<img\b[^>]*>/g) ?? []) {
    if (!/\salt="/.test(img)) fail(name, `<img> without alt: ${img.slice(0, 80)}`);
  }

  // Internal links and assets must exist.
  const refs = [...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (ref.startsWith("#") || /^(mailto:|tel:|data:)/.test(ref)) continue;
    if (/^https?:\/\//.test(ref)) {
      if (/\.(jpe?g|png|webp|gif)(\?|$)/i.test(ref) && !ref.includes("/og-image.png")) {
        fail(name, `externally hosted image: ${ref}`);
      }
      if (/fonts\.(googleapis|gstatic)\.com/.test(ref)) fail(name, `external font: ${ref}`);
      continue;
    }
    if (!ref.startsWith("/")) continue;
    if (!resolveFile(ref)) fail(name, `broken reference ${ref}`);
  }
}

if (errors.length) {
  console.error(`✖ Smoke test failed (${errors.length} problem${errors.length > 1 ? "s" : ""}):`);
  for (const e of errors.slice(0, 50)) console.error("  - " + e);
  if (errors.length > 50) console.error(`  … and ${errors.length - 50} more`);
  process.exit(1);
}
console.log(`✔ Smoke test passed: ${pages.length} pages checked (base ${BASE}).`);
