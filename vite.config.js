import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Use a relative base so the built site works on any static host
// (GitHub Pages project sites, Netlify, Vercel, or opened locally).
export default defineConfig({
  base: "./",
  plugins: [react()],
});
