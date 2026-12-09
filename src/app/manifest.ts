import type { MetadataRoute } from "next";
import { content } from "@/lib/data";

// `next build` sırasında statik /manifest.webmanifest üretir (PWA meta).
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: content.site.name,
    short_name: content.profile.name,
    description: content.site.description.tr,
    start_url: "/",
    display: "standalone",
    background_color: "#f3ece1",
    theme_color: "#f3ece1",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
