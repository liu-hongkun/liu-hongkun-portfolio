import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vite.dev/config/
export default defineConfig({
  // Relative base so the built assets work whether the site is served from
  // a domain root (user/org GitHub Pages site) or a subpath
  // (https://<user>.github.io/<repo>/, a project GitHub Pages site).
  base: './',
  plugins: [react()],
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
