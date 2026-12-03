import type { MetadataRoute } from "next";

const base = "https://www.farnorthcrane.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/about",
    "/contact",
    "/past-projects",
    "/blog",
    "/heavy-equipment-transport-services-saskatoon",
    "/industrial-plant-maintenance-saskatoon",
    "/residential-and-commercial-crane-rentals-saskatoon",
    "/blog/how-long-can-you-rent-a-crane",
    "/blog/truck-cranes-vs-flatbed-hauling",
    "/blog/how-to-choose-a-crane-company",
    "/blog/crane-certification-saskatchewan",
    "/blog/crane-services-commercial-build",
  ].map((p) => ({ url: `${base}${p}` }));
}
