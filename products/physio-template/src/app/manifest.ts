import type { MetadataRoute } from "next";
import { CLINIC } from "@/content/clinic";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: CLINIC.name,
    short_name: "A-Khan Physio",
    description: CLINIC.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#153e75",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
