import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base "./" lets the built site run from any sub-folder (for example GitHub Pages)
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()]
});
