import { schema } from "@/resources";
import type { MetadataRoute } from "next";

/**
 * What a phone or desktop uses when the app is added to a home screen or
 * installed: the name under the icon, the window it opens in, and the icons
 * `npm run icons` draws from the mark (scripts/app-icons.mjs). iOS reads
 * src/app/apple-icon.png instead of these. Keep background_color in step with
 * the icons' --background.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: schema.name,
    short_name: schema.name,
    description: schema.description,
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#05070f",
    theme_color: "#05070f",
    icons: [
      { src: "/app-icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/app-icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      {
        src: "/app-icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
