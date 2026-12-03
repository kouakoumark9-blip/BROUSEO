import type { Metadata } from "next";
import type { Place } from "@/data/places/types";

export function placeMeta(p: Place, path: string): Metadata {
  const title = `Consultant SEO ${p.inName} | Référencement Google`;
  const description = (p.metaDesc ?? `Consultant SEO freelance ${p.inName} : référencement Google, site web, Google Maps et e-commerce. Devis sur mesure et suivi mensuel.`).slice(0, 155);
  return {
    title: { absolute: title.length <= 60 ? title : `Consultant SEO ${p.inName} | Brou SEO` },
    description,
    alternates: { canonical: path, languages: { [p.hreflang]: path } },
    openGraph: { title, description, url: path, locale: p.hreflang.replace("-", "_") },
  };
}
