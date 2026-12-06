import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Huurbaken",
    short_name: "Huurbaken",
    description: "Huurbaken koopt verhuurde woningen en panden rechtstreeks van eigenaren. (Testwebsite)",
    start_url: "/nl",
    display: "standalone",
    background_color: "#EEF1EC",
    theme_color: "#0F3B3A",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon.png", type: "image/png", sizes: "180x180" },
      { src: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
  };
}
