import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: "127.0.0.1", // IPv4 avoids "localhost" problems on some Windows machines
    port: 5173,
    // During development, send /api requests to the Express server.
    proxy: { "/api": "http://localhost:5000" },
  },
});
