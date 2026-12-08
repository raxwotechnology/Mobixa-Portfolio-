/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// In development the API runs on :5000 (npm run dev in the project root); /api is proxied to it.
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        // The API compares the browser's Origin with the host it was reached on, so pass the original host along.
        configure: (proxy) =>
          proxy.on("proxyReq", (proxyReq, req) => proxyReq.setHeader("x-forwarded-host", req.headers.host)),
      },
      "/uploads": "http://localhost:5000",
    },
  },
});
