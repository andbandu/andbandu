import type { MetadataRoute } from "next";
import { SITE_PROFILE } from "@/data/profile";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_PROFILE.name} — ${SITE_PROFILE.roleTagline}`,
    short_name: SITE_PROFILE.shortName,
    description: SITE_PROFILE.bioShort,
    start_url: "/",
    display: "standalone",
    background_color: "#050505",
    theme_color: "#F04E4E",
    icons: [
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
