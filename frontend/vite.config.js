import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      external: [],
    },
  },
  server: {
    historyApiFallback: true,
    proxy: {
      "/api": "http://localhost:5000",
    },
  },
});
