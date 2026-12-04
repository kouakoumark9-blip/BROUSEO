import type { Place } from "./types";
import { abidjan } from "./abidjan";
import { bouake } from "./bouake";
import { dakar } from "./dakar";
import { senegal } from "./senegal";
import * as ci1 from "./ci-1";
import * as ci2 from "./ci-2";
import * as ci3 from "./ci-3";
import * as ci4 from "./ci-4";
import * as com1 from "./communes-1";
import * as com2 from "./communes-2";
import * as com3 from "./communes-3";
import * as cap1 from "./cap-1";
import * as cap2 from "./cap-2";
import * as pays1 from "./pays-1";
import * as pays2 from "./pays-2";
import { VILLES_AFRIQUE } from "./villes-afrique";
import { PAYS_CENTRALE } from "./pays-centrale";

/** Le site cible les pays francophones : les pays anglophones et lusophones sont écartés. */
const EXCLUS = ["ghana", "nigeria", "gambie", "sierra-leone", "liberia", "guinee-bissau", "cap-vert"];

const all = (m: Record<string, unknown>) => Object.values(m) as Place[];

/** Ajouter une ville ou un pays = créer un fichier de données et l'exporter dans l'un de ces modules. */
const ALL: Place[] = [
  abidjan, bouake, dakar, senegal,
  ...all(ci1), ...all(ci2), ...all(ci3), ...all(ci4),
  ...all(com1), ...all(com2), ...all(com3),
  ...all(cap1), ...all(cap2),
  ...all(pays1), ...all(pays2),
  ...VILLES_AFRIQUE, ...PAYS_CENTRALE,
];
export const PLACES: Place[] = ALL.filter((p) => !EXCLUS.includes(p.countrySlug));

export const getPlace = (slug: string) => PLACES.find((p) => p.slug === slug);
export const cityPlaces = () => PLACES.filter((p) => p.kind !== "pays");
export const countryPlaces = () => PLACES.filter((p) => p.kind === "pays");
export const placeUrl = (p: Place) => (p.kind === "pays" ? `/pays/${p.slug}` : `/referencement-google/${p.slug}`);
