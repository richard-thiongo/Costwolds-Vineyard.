import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Costwolds Vineyard & Estate",
    short_name: "Costwolds",
    description:
      "Estate-grown table grapes, heritage cultivars, sustainable viticulture, and seasonal tastings at Costwolds.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF8F5",
    theme_color: "#800020",
    icons: [
      {
        src: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
