import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Served from the domain root; set BASE_PATH (e.g. /repo-name/) only to host under a sub-path.
  base: process.env.BASE_PATH || "/",
  plugins: [react(), tailwindcss()],
  build: {
    // Keep SVG shape/logo assets as files so they cache well; small ones inline.
    assetsInlineLimit: 2048,
  },
});
