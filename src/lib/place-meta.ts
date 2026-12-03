import type { Metadata } from "next";
import type { Place } from "@/data/places/types";
import { PLACES } from "@/data/places";

const first = <T,>(c: T[], ok: (x: T) => boolean) => c.find(ok) ?? c[c.length - 1];
const fit = (parts: string[], max: number) => { let out = ""; for (const p of parts) { const next = out ? `${out} ${p}` : p; if (next.length > max) break; out = next; } return out; };
const lc = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** Titre et description uniques par ville ou pays, formulés comme les recherches des internautes (SEO + GEO). */
export function placeMeta(p: Place, path: string): Metadata {
  const parent = p.parent ? PLACES.find((x) => x.slug === p.parent) : undefined;
  const where = parent ? `${p.inName}, ${parent.name}` : p.inName;
  const inCI = p.countrySlug === "cote-d-ivoire";
  const t = p.kind === "pays"
    ? [`Consultant SEO ${p.inName} : référencement Google`, `Consultant SEO ${p.inName} : Google et sites web`, `Consultant SEO ${p.inName}`]
    : [
        ...(inCI ? [] : [`Consultant SEO ${p.inName} (${p.countryName}) : référencement Google`]),
        `Consultant SEO ${where} : référencement Google`,
        `Consultant SEO ${p.inName} : référencement Google`,
        `Consultant SEO ${p.inName}`,
      ];
  const title = first(t, (x) => x.length <= 60);
  const s = p.sectors.slice(0, 2).map((x) => lc(x.name));
  const d = p.districts.slice(0, 3);
  let desc: string;
  if (p.kind === "pays") {
    const cities = PLACES.filter((x) => x.countrySlug === p.countrySlug && x.kind !== "pays").map((x) => x.name).slice(0, 4);
    desc = fit([
      `Besoin d'un consultant SEO ${p.inName} ?`,
      "Référencement Google, Maps, site rapide et e-commerce.",
      cities.length ? `Villes : ${cities.join(", ")}.` : "",
      "Devis sous 24 h.",
    ].filter(Boolean), 155);
  } else {
    const sectorTxt = s.length === 2 ? `${s[0]}, ${s[1]}` : s[0] ?? "commerces et services";
    desc = fit([
      `Consultant SEO freelance ${where}${inCI ? "" : ` (${p.countryName})`} :`,
      `référencement Google, fiche Maps et site rapide pour ${sectorTxt}.`,
      d.length ? `${d.slice(0, 2).join(", ")}…` : "",
      "Devis sous 24 h.",
    ].filter(Boolean), 155);
  }
  if (p.kind === "pays" && desc.length < 120) desc = `${desc} Paiement mobile et suivi mensuel.`;
  if (desc.length < 90) desc = `Consultant SEO freelance ${where} : référencement Google, fiche Google Maps et site web rapide sur mobile. Devis sous 24 h.`;
  return {
    title: { absolute: title },
    description: desc,
    alternates: { canonical: path, languages: { [p.hreflang]: path } },
    openGraph: { title, description: desc, url: path, locale: p.hreflang.replace("-", "_") },
  };
}
