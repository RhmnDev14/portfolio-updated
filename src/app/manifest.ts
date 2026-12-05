import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.title,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#E9EDF1",
    theme_color: "#E9EDF1",
    icons: [{ src: "/icon", sizes: "64x64", type: "image/png" }],
  };
}
