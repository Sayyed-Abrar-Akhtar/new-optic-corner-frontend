import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/cart", "/api/"],
    },
    sitemap: "https://www.newopticcorner.com.np/sitemap.xml",
    host: "https://www.newopticcorner.com.np",
  };
}
