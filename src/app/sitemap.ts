import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "/", priority: 1 },
    { path: "/services/", priority: 0.9 },
    { path: "/book/", priority: 0.9 },
    { path: "/contact/", priority: 0.8 },
  ];
  return pages.map(({ path, priority }) => ({
    url: `${site.domain}${path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
