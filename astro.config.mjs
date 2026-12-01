import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://mhmdrojil.com",
  vite: { plugins: [tailwindcss()] },
});
