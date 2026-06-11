import type { MetadataRoute } from "next";
import { services } from "@/app/services/data";
import { siteUrl } from "@/lib/site";

type SitemapEntry = MetadataRoute.Sitemap[number];

const routes = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/a-propos", priority: 0.75, changeFrequency: "monthly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/mentions-legales", priority: 0.4, changeFrequency: "yearly" },
  { path: "/politique-confidentialite", priority: 0.4, changeFrequency: "yearly" },
  ...services.map((service) => ({
    path: `/services/${service.slug}`,
    priority: 0.86,
    changeFrequency: "monthly" as const,
  })),
] satisfies Array<{
  path: string;
  priority: number;
  changeFrequency: SitemapEntry["changeFrequency"];
}>;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
