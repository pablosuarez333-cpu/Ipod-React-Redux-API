import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  server: {
    port: 5173,
    strictPort: false,

    proxy: {
      "/audiodb": {
        target: "https://www.theaudiodb.com",
        changeOrigin: true,
        secure: true,
        rewrite: (path) =>
          path.replace(/^\/audiodb/, ""),
      },
    },
  },
});