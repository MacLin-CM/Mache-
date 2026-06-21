import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// IMPORTANT: replace 'mache-hardware-app' below with your actual GitHub repo name.
// GitHub Pages serves project sites from https://<username>.github.io/<repo-name>/
// so Vite needs to know that sub-path when it builds asset links.
export default defineConfig({
  plugins: [react()],
  base: "/mache-hardware-app/",
});
