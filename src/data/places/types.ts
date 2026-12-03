export type Place = {
  slug: string;
  name: string;
  /** "à Abidjan", "au Sénégal" : sert au H1 et aux titres */
  inName: string;
  kind: "ville" | "commune" | "capitale" | "pays";
  countrySlug: string;
  countryName: string;
  /** code hreflang, ex. fr-CI */
  hreflang: string;
  /** slug de la ville parente (communes d'Abidjan) */
  parent?: string;
  intro: string[];
  economy: string;
  searchHabits: string;
  sectors: { name: string; text: string }[];
  /** 6 déclinaisons, dans l'ordre de SERVICES */
  services: [string, string, string, string, string, string];
  whyLocal: { title: string; text: string }[];
  figures: { v: string; l: string }[];
  districtsTitle: string;
  districts: string[];
  districtsText: string;
  caseStudy: { title: string; context: string; actions: string[]; goal: string };
  faq: { q: string; a: string }[];
  /** À renseigner uniquement avec un vrai témoignage client */
  testimonial?: { quote: string; author: string; role: string };
  nearby: string[];
  metaDesc?: string;
};
