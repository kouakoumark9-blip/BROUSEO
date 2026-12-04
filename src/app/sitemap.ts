import type { MetadataRoute } from "next";
import { LOCAL_SERVICE_SLUGS, SERVICES, SITE } from "@/lib/site";
import { POSTS } from "@/data/blog";
import { PLACES, placeUrl } from "@/data/places";
import { FREELANCE_SLUGS } from "@/data/freelance";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-03");
  return [
    { url: SITE.url, lastModified: now, priority: 1 },
    ...["a-propos", "realisations", "tarifs", "blog", "contact", "plan-du-site", "pays", "referencement-google", "mentions-legales", "politique-de-confidentialite"].map((p) => ({ url: `${SITE.url}/${p}`, lastModified: now, priority: 0.7 })),
    ...POSTS.map((p) => ({ url: `${SITE.url}/blog/${p.slug}`, lastModified: new Date(p.date), priority: 0.6 })),
    ...SERVICES.map((s) => ({ url: `${SITE.url}/${s.slug}`, lastModified: now, priority: 0.8 })),
    ...LOCAL_SERVICE_SLUGS.flatMap((s) => PLACES.map((p) => ({ url: `${SITE.url}/${s}/${p.slug}`, lastModified: now, priority: 0.6 }))),
    ...["freelance", ...FREELANCE_SLUGS.map((s) => `freelance/${s}`)].map((p) => ({ url: `${SITE.url}/${p}`, lastModified: now, priority: 0.7 })),
    ...FREELANCE_SLUGS.flatMap((s) => PLACES.map((p) => ({ url: `${SITE.url}/freelance/${s}/${p.slug}`, lastModified: now, priority: 0.5 }))),
    ...PLACES.map((p) => ({ url: `${SITE.url}${placeUrl(p)}`, lastModified: now, priority: p.kind === "pays" ? 0.7 : 0.8 })),
  ];
}
