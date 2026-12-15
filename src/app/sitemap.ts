import type { MetadataRoute } from "next";

const siteUrl = "https://www.newopticcorner.com.np";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    { path: "/bluecut", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/power-glasses", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/sunglasses", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/contact-lens", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/legal/faqs", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "/legal/about_us", priority: 0.4, changeFrequency: "monthly" as const },
    { path: "/legal/prescription", priority: 0.4, changeFrequency: "monthly" as const },
    { path: "/legal/returns", priority: 0.3, changeFrequency: "monthly" as const },
    { path: "/legal/privacy_policy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/legal/terms_and_conditions", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  return pages.map((page) => ({
    url: `${siteUrl}${page.path}`,
    lastModified: new Date(),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
