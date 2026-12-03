import type { MetadataRoute } from "next";

import { articles, extraPages } from "@/lib/articles";

const base = "https://www.farnorthcrane.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/",
    "/about",
    "/contact",
    "/past-projects",
    "/heavy-equipment-transport-services-saskatoon",
    "/industrial-plant-maintenance-saskatoon",
    "/residential-and-commercial-crane-rentals-saskatoon",
    ...extraPages,
  ].map((p) => ({ url: `${base}${p}` }));

  const latest = articles.map((a) => a.lastModified).sort().pop();
  const blog = { url: `${base}/blog`, lastModified: latest };
  const posts = articles.map((a) => ({
    url: `${base}/blog/${a.slug}`,
    lastModified: a.lastModified,
  }));
  return [...pages, blog, ...posts];
}
