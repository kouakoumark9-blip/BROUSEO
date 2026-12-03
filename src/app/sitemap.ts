import type { MetadataRoute } from "next";
import { SERVICES, SITE } from "@/lib/site";
import { PLACES, placeUrl } from "@/data/places";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE.url, lastModified: now, priority: 1 },
    ...SERVICES.map((s) => ({ url: `${SITE.url}/${s.slug}`, lastModified: now, priority: 0.8 })),
    ...PLACES.map((p) => ({ url: `${SITE.url}${placeUrl(p)}`, lastModified: now, priority: p.kind === "pays" ? 0.7 : 0.8 })),
  ];
}
