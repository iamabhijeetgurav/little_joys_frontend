import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3002,
    proxy: {
      "/api/v1/users": {
        target: "http://localhost:8095",
        changeOrigin: true
      },
      "/api/v1/cake": {
        target: "http://localhost:8097",
        changeOrigin: true
      },
      "/api/v1/addons": {
        target: "http://localhost:8097",
        changeOrigin: true
      },
      "/api/v1/orders": {
        target: "http://localhost:8098",
        changeOrigin: true
      }
    }
  }
});
