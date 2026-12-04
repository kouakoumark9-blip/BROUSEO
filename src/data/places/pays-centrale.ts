import { mk } from "./build";
import { COUNTRIES } from "./villes-afrique";
import type { Place } from "./types";

type P = {
  key: keyof typeof COUNTRIES; inName: string; blurb: string; eco: string; sectors: [string, string][];
  cities: string[]; searches: string[]; cs: [string, string]; nearby: string[];
};

const ROWS: P[] = [
  { key: "cm", inName: "au Cameroun", blurb: "Le Cameroun, en Afrique centrale, relie Douala, son grand port, Yaoundé, sa capitale, et des régions agricoles actives ; le français et l'anglais y sont langues officielles.",
    eco: "Port de Douala, agriculture (cacao, café, coton), pétrole, bois, commerce et services soutiennent l'économie.",
    sectors: [["Commerce et import-export", "Grossistes, transitaires et marchés."], ["Agriculture et agro-industrie", "Cacao, café, coton et transformation."], ["Services et tourisme", "Hôtels, restaurants, cliniques et cabinets."]],
    cities: ["Yaoundé", "Douala", "Bafoussam", "Garoua"], searches: ["restaurant Douala", "clinique Yaoundé", "grossiste Bafoussam"], cs: ["un transitaire de Douala", "Un transitaire connu par réseau mais peu visible pour de nouveaux clients."], nearby: ["yaounde", "douala", "bafoussam", "garoua"] },
  { key: "ga", inName: "au Gabon", blurb: "Le Gabon, sur la côte atlantique de l'Afrique centrale, est un pays forestier et pétrolier centré sur Libreville et Port-Gentil.",
    eco: "Pétrole, mines (manganèse), bois, services et commerce structurent l'économie, avec une clientèle d'entreprises importante.",
    sectors: [["Pétrole et services associés", "Sous-traitants et logistique."], ["Mines et bois", "Fournisseurs et transport."], ["Hôtellerie et services", "Hôtels, restaurants et prestataires."]],
    cities: ["Libreville", "Port-Gentil", "Franceville"], searches: ["restaurant Libreville", "hôtel Port-Gentil", "agence immobilière Libreville"], cs: ["un prestataire de services aux entreprises", "Un prestataire connu par réseau mais invisible pour de nouveaux clients."], nearby: ["libreville", "port-gentil", "franceville"] },
  { key: "cg", inName: "au Congo", blurb: "Le Congo (Brazzaville), en Afrique centrale, s'organise autour de sa capitale Brazzaville et du port pétrolier de Pointe-Noire.",
    eco: "Pétrole, port, bois, commerce, transport fluvial et services animent l'économie.",
    sectors: [["Pétrole et logistique", "Sous-traitants, transitaires et transport."], ["Commerce et distribution", "Boutiques, grossistes et marchés."], ["Services", "Hôtels, cliniques et cabinets."]],
    cities: ["Brazzaville", "Pointe-Noire"], searches: ["restaurant Brazzaville", "hôtel Pointe-Noire", "clinique Brazzaville"], cs: ["un commerce de Brazzaville", "Un commerce connu localement mais peu visible en ligne."], nearby: ["brazzaville", "pointe-noire"] },
  { key: "cd", inName: "en RDC", blurb: "La République démocratique du Congo est un vaste pays d'Afrique centrale, avec Kinshasa, l'une des plus grandes villes d'Afrique, et des pôles miniers comme Lubumbashi.",
    eco: "Mines (cuivre, cobalt), agriculture, commerce, transport et services soutiennent l'économie, avec une forte économie informelle.",
    sectors: [["Mines et sous-traitance", "Fournisseurs, logistique et maintenance."], ["Commerce et distribution", "Boutiques, grossistes et vente en ligne."], ["Services aux entreprises", "Cabinets, banques et prestataires."]],
    cities: ["Kinshasa", "Lubumbashi", "Matadi"], searches: ["restaurant Kinshasa", "fournisseur mines Lubumbashi", "transitaire Matadi"], cs: ["une boutique de Kinshasa", "Une boutique connue localement mais peu visible en ligne."], nearby: ["kinshasa", "lubumbashi", "matadi"] },
  { key: "td", inName: "au Tchad", blurb: "Le Tchad, au cœur de l'Afrique centrale, s'organise autour de N'Djamena, sa capitale, et du sud agricole autour de Moundou.",
    eco: "Élevage, coton, pétrole, commerce et services soutiennent l'économie.",
    sectors: [["Commerce", "Boutiques, grossistes et marchés."], ["Élevage et agriculture", "Éleveurs, coton et céréales."], ["ONG et services", "Prestataires des organisations et institutions."]],
    cities: ["N'Djamena", "Moundou"], searches: ["hôtel N'Djamena", "restaurant N'Djamena", "grossiste Moundou"], cs: ["un prestataire de services aux ONG", "Un prestataire connu par réseau mais invisible pour de nouveaux clients."], nearby: ["ndjamena", "moundou"] },
];

const make = (r: P): Place => {
  const c = COUNTRIES[r.key];
  const mm = c.mm.split(" ou ")[0].split(", ")[0];
  return mk({
    slug: c.slug, name: c.name, inName: r.inName, kind: "pays", country: [c.slug, c.name, c.hl],
    intro: [
      r.blurb,
      `Je suis Brou, consultant SEO freelance basé en Côte d'Ivoire. Je travaille entièrement à distance avec des entreprises ${r.inName} pour qu'elles apparaissent sur Google et Google Maps, avec un paiement adapté (${c.mm}).`,
      "Devis sur mesure, plan d'action clair et suivi mensuel par WhatsApp et visioconférence.",
    ],
    economy: r.eco,
    search: `Les internautes cherchent surtout sur mobile, en français : « ${r.searches.join(" », « ")} ». Un site léger, une fiche Google Maps complète et WhatsApp pour le contact augmentent vos chances de convertir.`,
    sectors: [...r.sectors, ["Services aux entreprises", "Cabinets, artisans et prestataires locaux."]],
    services: [
      `Référencement Google : visibilité nationale et ville par ville ${r.inName}.`,
      `Création de site web : site léger, rapide sur mobile, avec ${mm} et WhatsApp.`,
      "Développement de logiciels : stocks, facturation, commandes et suivi.",
      `Google Business Profile : fiches Maps pour apparaître près de vos clients ${r.inName}.`,
      `Google Search Console : suivi des requêtes et de l'indexation ${r.inName}.`,
      "Google Merchant Center : produits visibles dans Google, selon l'éligibilité du marché.",
    ],
    why: [
      ["Un marché francophone", "Votre clientèle cherche en français : un contenu clair dans sa langue fait la différence."],
      ["Des villes peu couvertes", "Peu d'entreprises ont une fiche Google complète hors des grandes villes."],
      ["Un mobile omniprésent", `Appel, WhatsApp et ${mm} permettent de convertir les visites en contacts et en ventes.`],
    ],
    figures: [[c.name, "pays"], ["À distance", "accompagnement par WhatsApp et visio"], [mm, "paiement courant"]],
    dTitle: `Villes ${r.inName} desservies`, districts: r.cities,
    dText: "J'accompagne des entreprises dans tout le pays, à distance, avec visioconférence et WhatsApp.",
    cs: { t: `Exemple : ${r.cs[0]}`, c: r.cs[1], a: ["Site clair avec offres et contacts", "Fiche Maps vérifiée et complète", "Pages par service et par ville", "Formulaire de devis et WhatsApp"], g: `Objectif visé : apparaître sur les recherches locales ${r.inName}.` },
    faq: [
      [`Pouvez-vous travailler pour des entreprises ${r.inName} ?`, "Oui, tout se fait à distance : appels, WhatsApp et visioconférence."],
      ["Mon réseau est parfois instable, est-ce un problème ?", "Je crée des pages légères qui chargent vite, même avec une connexion limitée."],
      ["Puis-je payer par paiement mobile ?", `Oui : ${c.mm}, ou virement selon votre situation.`],
      ["Quel délai pour voir des résultats ?", "Souvent 2 à 4 mois pour Google Maps, davantage pour des requêtes très disputées. Aucune position n'est garantie."],
      ["Comment obtenir un devis ?", "Écrivez-moi par WhatsApp ou via le formulaire : je réponds sous 24 h ouvrées."],
    ],
    nearby: r.nearby,
  });
};

export const PAYS_CENTRALE: Place[] = ROWS.map(make);
