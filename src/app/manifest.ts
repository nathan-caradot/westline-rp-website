import type { MetadataRoute } from "next";
import { SITE } from "@/config/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.alternateName,
    short_name: SITE.name,
    description: SITE.description,
    start_url: "/",
    display: "standalone",
    background_color: "#080712",
    theme_color: "#080712",
    lang: SITE.language,
    icons: [
      {
        src: "/images/logo-sans-fond.png",
        sizes: "500x500",
        type: "image/png",
      },
    ],
  };
}
