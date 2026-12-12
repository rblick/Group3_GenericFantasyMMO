// Generic Fantasy MMO | Group 3 | Build from index.html for static hosting.
// Student IDs (members 1-5): pending team confirmation
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  plugins: [react()],
  build: {
    manifest: true,
  },
});
