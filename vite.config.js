import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages project site URL:
// https://supriyagupta02.github.io/supriya-portfolio/
export default defineConfig({
  plugins: [react()],
  base: "/supriya-portfolio/",
});