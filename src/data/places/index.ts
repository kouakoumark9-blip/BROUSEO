import type { Place } from "./types";
import { abidjan } from "./abidjan";
import { bouake } from "./bouake";
import { dakar } from "./dakar";
import { senegal } from "./senegal";

/** Ajouter une ville ou un pays = créer un fichier de données et l'ajouter ici. */
export const PLACES: Place[] = [abidjan, bouake, dakar, senegal];

export const getPlace = (slug: string) => PLACES.find((p) => p.slug === slug);
export const cityPlaces = () => PLACES.filter((p) => p.kind !== "pays");
export const countryPlaces = () => PLACES.filter((p) => p.kind === "pays");
export const placeUrl = (p: Place) => (p.kind === "pays" ? `/pays/${p.slug}` : `/referencement-google/${p.slug}`);
