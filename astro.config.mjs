// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

// Deployment. The site is the `sigcse2027` repo in the csed-entrepreneurship
// GitHub organization, so GitHub Pages serves it at
// https://csed-entrepreneurship.github.io/sigcse2027/.
// `base` must match the repo name. For a custom domain or a <org>.github.io
// repo, set base to "/". Internal links and images go through
// src/utils/url.ts, so these two values are all that needs changing.
export default defineConfig({
  site: "https://csed-entrepreneurship.github.io",
  base: "/sigcse2027/",
  trailingSlash: "ignore",
  integrations: [tailwind({ applyBaseStyles: false })],
});
