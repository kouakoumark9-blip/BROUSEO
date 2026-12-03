import type { Place } from "./types";

type S = [string, string];
type In = {
  slug: string; name: string; inName: string; kind?: Place["kind"]; parent?: string;
  country?: [string, string, string]; // slug, nom, hreflang
  intro: string[]; economy: string; search: string; sectors: S[]; services: Place["services"];
  why: S[]; figures: S[]; dTitle: string; districts: string[]; dText: string;
  cs: { t: string; c: string; a: string[]; g: string }; faq: S[]; nearby: string[]; metaDesc?: string;
};

const CI: [string, string, string] = ["cote-d-ivoire", "Côte d'Ivoire", "fr-CI"];

/** Construit un Place à partir d'une saisie compacte. */
export function mk(i: In): Place {
  const [countrySlug, countryName, hreflang] = i.country ?? CI;
  return {
    slug: i.slug, name: i.name, inName: i.inName, kind: i.kind ?? "ville", countrySlug, countryName, hreflang, parent: i.parent,
    intro: i.intro, economy: i.economy, searchHabits: i.search,
    sectors: i.sectors.map(([name, text]) => ({ name, text })), services: i.services,
    whyLocal: i.why.map(([title, text]) => ({ title, text })), figures: i.figures.map(([v, l]) => ({ v, l })),
    districtsTitle: i.dTitle, districts: i.districts, districtsText: i.dText,
    caseStudy: { title: i.cs.t, context: i.cs.c, actions: i.cs.a, goal: `${i.cs.g} Exemple de démarche, pas un résultat client publié.` },
    faq: i.faq.map(([q, a]) => ({ q, a })), nearby: i.nearby, metaDesc: i.metaDesc,
  };
}
