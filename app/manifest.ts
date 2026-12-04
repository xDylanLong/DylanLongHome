import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dylan Long - Founder of SnapSnap",
    short_name: "Dylan Long",
    description: "Dylan Long's personal homepage and current map of AI products.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8f3e8",
    theme_color: "#f8f3e8",
    icons: [
      { src: "/dylan-ip/icon.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
