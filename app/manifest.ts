import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { seo } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} - Software Engineer`,
    short_name: site.name.split(" ")[0],
    description: seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f5f4f1",
    theme_color: "#1a1a1a",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
