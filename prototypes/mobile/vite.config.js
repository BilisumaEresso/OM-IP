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
      includeAssets: ["favicon.svg", "icons/omishgo.svg"],
      manifest: {
        name: "OmishGo Marketplace",
        short_name: "OmishGo",
        description: "A demonstration of the OmishGo farmer-to-buyer marketplace.",
        theme_color: "#075D38",
        background_color: "#F7FAF8",
        display: "standalone",
        orientation: "portrait",
        start_url: "/",
        icons: [{ src: "/icons/omishgo.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }]
      },
      workbox: {
        navigateFallback: "/index.html",
        globPatterns: ["**/*.{js,css,html,svg,png,ico,woff2}"]
      }
    })
  ]
});
