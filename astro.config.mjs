// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

// Deployment. GitHub Pages serves this repo at the custom domain
// https://csee.cs.ou.edu/ (a CNAME that OU IT set up, pointing at
// csed-entrepreneurship.github.io). The custom domain is set in the repo's
// Settings > Pages, and the site sits at the domain root, so base is "/".
// Internal links and images go through src/utils/url.ts, so these two values
// are all that needs changing if the address moves.
export default defineConfig({
  site: "https://csee.cs.ou.edu",
  base: "/",
  trailingSlash: "ignore",
  integrations: [tailwind({ applyBaseStyles: false })],
});
