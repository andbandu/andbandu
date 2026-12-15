import type { MetadataRoute } from "next";
import { SITE_PROFILE } from "@/data/profile";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_PROFILE.url}/sitemap.xml`,
    host: SITE_PROFILE.url,
  };
}
