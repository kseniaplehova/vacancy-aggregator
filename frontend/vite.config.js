import legacy from "@vitejs/plugin-legacy";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ command }) => ({
  plugins: [react(), legacy({ targets: ["defaults", "ios >= 10", "android >= 5", "chrome >= 49"] })],
  base: command === "build" ? "/static/" : "/",
  server: {
    port: 5173,
    proxy: { "/api": "http://127.0.0.1:8000" },
  },
}));
