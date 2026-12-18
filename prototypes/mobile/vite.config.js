import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.svg", "icons/omishgo.svg", "icons/icon-192.png", "icons/icon-512.png"],
      manifest: {
        id: "/",
        name: "OmishGo Marketplace (Demo)",
        short_name: "OmishGo",
        description: "English-only interactive prototype of the OmishGo Farmer and Buyer agricultural marketplace.",
        theme_color: "#1B5E20",
        background_color: "#F8FAF8",
        display: "standalone",
        orientation: "portrait",
        start_url: "/",
        scope: "/",
        icons: [
          {
            src: "/icons/icon-192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any"
          },
          {
            src: "/icons/icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable"
          },
          {
            src: "/icons/omishgo.svg",
            sizes: "any",
            type: "image/svg+xml",
            purpose: "any"
          }
        ]
      },
      workbox: {
        navigateFallback: "/index.html",
        globPatterns: ["**/*.{js,css,html,svg,png,ico,woff2}"],
        // Keep service-worker cache strictly limited to static app-shell assets (never private/user data).
        runtimeCaching: []
      }
    })
  ],
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setupTests.js",
    globals: true
  }
});
