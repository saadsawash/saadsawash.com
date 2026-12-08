import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://saadsawash.com", changeFrequency: "monthly", priority: 1 }];
}
