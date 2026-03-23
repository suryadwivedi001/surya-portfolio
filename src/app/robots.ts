import { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/constants";

/** Generate robots.txt — allow crawling but block admin/API routes */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/api/"],
    },
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
  };
}
