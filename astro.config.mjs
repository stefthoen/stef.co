// @ts-check
import { defineConfig } from "astro/config"

// Static build; Cloudflare serves dist/ (see wrangler.jsonc).
export default defineConfig({
  site: "https://stef.co",
  // Code in a post takes the terminal colours of the site (Prose.astro).
  markdown: { syntaxHighlight: false },
})
