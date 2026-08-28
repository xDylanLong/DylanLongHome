import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dylan Long - Founder of SnapSnap",
    short_name: "Dylan Long",
    description: "Dylan Long's personal homepage and current map of AI products.",
    start_url: "/",
    display: "standalone",
    background_color: "#f3e6cc",
    theme_color: "#f3e6cc",
    icons: [
      { src: "/dylanlong-pet-badge.png", sizes: "512x512", type: "image/png", purpose: "any maskable" },
      { src: "/favicon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
  };
}
