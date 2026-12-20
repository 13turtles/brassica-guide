import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Served from a sub-path on GitHub Pages project sites (e.g. /brassica-guide/).
// CI sets BASE_PATH; locally it defaults to "/".
const base = process.env.BASE_PATH ?? "/";

export default defineConfig({
  base,
  resolve: { tsconfigPaths: true },
  // Same value on server and client, so there is no hydration mismatch around New Year.
  define: { __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()) },
  plugins: [
    tanstackStart({
      router: { basepath: base },
      // Static hosting: prerender every route to HTML at build time. Routes are
      // discovered by crawling links from "/"; the SPA shell is emitted as
      // 404.html so GitHub Pages serves it for any unknown URL.
      prerender: { enabled: true, crawlLinks: true, failOnError: true },
      spa: { enabled: true, prerender: { outputPath: "/404" } },
      pages: [{ path: "/" }, { path: "/sitemap.xml" }],
    }),
    viteReact(),
    tailwindcss(),
  ],
});
