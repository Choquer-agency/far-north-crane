import type { MetadataRoute } from "next";

const base = "https://www.farnorthcrane.com";

import { articles } from "@/lib/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/",
    "/about",
    "/contact",
    "/past-projects",
    "/heavy-equipment-transport-services-saskatoon",
    "/industrial-plant-maintenance-saskatoon",
    "/residential-and-commercial-crane-rentals-saskatoon",
  ].map((p) => ({ url: `${base}${p}` }));

  const latest = articles.map((a) => a.lastModified).sort().pop();
  const blog = { url: `${base}/blog`, lastModified: latest };
  const posts = articles.map((a) => ({
    url: `${base}/blog/${a.slug}`,
    lastModified: a.lastModified,
  }));
  return [...pages, blog, ...posts];
}
