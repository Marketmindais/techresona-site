import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

export default defineConfig({
  site: "https://techresona.com",
  integrations: [tailwind()],
  output: "static",
});
