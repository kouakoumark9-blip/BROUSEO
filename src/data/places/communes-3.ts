import { mk } from "./build";

const P = { kind: "commune" as const, parent: "abidjan" };
const PAY = "Orange Money, MTN Money, Moov Money, Wave ou virement.";

export const adjame = mk({
  ...P, slug: "adjame", name: "Adjamé", inName: "à Adjamé",
  intro: [
    "Adjamé est le plus grand marché d'Abidjan et un carrefour de transport majeur : gare routière, grossistes, pièces détachées, tissus, électronique, grandes pharmacies et commerces de gros. Des milliers de commerçants y vendent chaque jour.",
    "Je suis Brou, consultant SEO freelance basé à Abidjan. J'aide les boutiques, grossistes, transporteurs et prestataires d'Adjamé à être visibles sur Google et à toucher des clients de toute la Côte d'Ivoire et de la sous-région.",
    "Devis sur mesure, suivi mensuel et WhatsApp.",
  ],
  economy: "Le marché d'Adjamé est le centre du commerce de gros du pays : pièces auto, électronique, tissus, quincaillerie, vêtements. La gare routière relie Abidjan à l'intérieur et aux pays voisins. De nombreux commerçants expédient aussi vers le Mali, le Burkina et la Guinée.",
  search: "On cherche « pièces détachées Adjamé », « grossiste tissu Adjamé », « téléphone Adjamé », « gare routière Adjamé ». Les clients de province et de l'étranger cherchent un fournisseur fiable avant de se déplacer.",
  sectors: [
    ["Pièces détachées et automobile", "Vendeurs de pièces et garages."],
    ["Électronique et téléphonie", "Boutiques, réparateurs et grossistes."],
    ["Tissus et mode", "Grossistes et créateurs."],
    ["Transport", "Compagnies de bus et fret."],
    ["Pharmacie et santé", "Grossistes et grandes pharmacies."],
  ],
  services: [
    "Référencement Google : visibilité sur « produit + Adjamé » auprès de clients de toute la sous-région.",
    "Création de site web : catalogue en ligne, devis et commande par WhatsApp.",
    "Développement de logiciels : stocks, ventes et facturation de gros.",
    "Google Business Profile : fiche Maps pour que les clients vous trouvent dans le marché.",
    "Google Search Console : suivi des requêtes de produits.",
    "Google Merchant Center : produits visibles dans Google, selon l'éligibilité.",
  ],
  why: [
    ["Un marché national", "La clientèle vient de tout le pays et de la sous-région."],
    ["Un commerce de gros", "Les acheteurs comparent catalogues et prix en ligne avant de venir."],
    ["Un marché saturé de boutiques", "Se faire trouver sur Google distingue de la masse."],
  ],
  figures: [["Plus grand marché", "d'Abidjan"], ["Gare routière", "liaisons nationales et régionales"], ["Gros", "clients de toute la sous-région"]],
  dTitle: "Zones d'Adjamé desservies", districts: ["Marché Gouro", "Gare routière", "Liberté", "220 Logements", "Williamsville", "Bracodi", "Village"],
  dText: "J'accompagne les entreprises d'Adjamé avec rendez-vous possible sur place.",
  cs: { t: "Exemple : un vendeur de pièces auto", c: "Un vendeur de pièces reconnu dans le marché mais inconnu des garagistes de province.", a: ["Catalogue en ligne par marque et modèle", "Fiche Maps vérifiée", "Commande par WhatsApp", "Pages pour les villes desservies"], g: "Objectif visé : apparaître sur « pièces détachées Adjamé »." },
  faq: [
    ["Puis-je vendre à distance ?", "Oui, avec un catalogue et un paiement mobile."],
    ["Pouvez-vous cibler d'autres pays ?", "Oui, avec des pages dédiées au Mali, au Burkina ou à la Guinée."],
    ["Quel délai ?", "3 à 6 mois pour des requêtes concurrentielles."],
    ["Puis-je gérer mon stock moi-même ?", "Oui, avec un outil simple."],
    ["Quels paiements ?", PAY],
  ],
  nearby: ["plateau", "abobo", "attecoube"],
});

export const attecoube = mk({
  ...P, slug: "attecoube", name: "Attécoubé", inName: "à Attécoubé",
  intro: [
    "Attécoubé est une commune du nord-ouest d'Abidjan bordée par la lagune Ébrié, avec des quartiers populaires très denses, la forêt du Banco toute proche, des activités de pêche, de commerce et d'artisanat.",
    "Je suis Brou, consultant SEO freelance basé à Abidjan. J'aide les commerçants, artisans, restaurateurs et prestataires d'Attécoubé à apparaître sur Google et à recevoir plus de demandes de leurs clients de proximité.",
    "Devis sur mesure, suivi mensuel et WhatsApp.",
  ],
  economy: "La pêche lagunaire, le petit commerce, la restauration de rue et l'artisanat structurent l'économie locale. La proximité du Plateau et d'Adjamé offre des débouchés, et la forêt du Banco attire quelques visiteurs.",
  search: "On cherche « restaurant poisson Attécoubé », « coiffure Attécoubé », « mécanicien Attécoubé », « pharmacie Attécoubé ». Les habitants utilisent surtout leur téléphone et privilégient la recommandation.",
  sectors: [
    ["Pêche et poisson", "Vendeurs et restaurants de poisson frais."],
    ["Petit commerce", "Boutiques et marchés."],
    ["Artisanat", "Couture, mécanique, réparation."],
    ["Restauration", "Maquis et traiteurs."],
    ["Services de proximité", "Écoles, pharmacies et salons."],
  ],
  services: [
    "Référencement Google : visibilité sur « métier + Attécoubé » et sur les quartiers.",
    "Création de site web : site simple, léger et WhatsApp.",
    "Développement de logiciels : caisses et stocks adaptés aux petites structures.",
    "Google Business Profile : fiche Maps pour être trouvé près de chez vous.",
    "Google Search Console : suivi des recherches locales.",
    "Google Merchant Center : produits visibles dans Google.",
  ],
  why: [
    ["Une commune dense", "De nombreux clients vivent à quelques pas."],
    ["Peu d'entreprises en ligne", "Une fiche complète est un vrai avantage."],
    ["Un voisinage de pôles d'affaires", "Le Plateau et Adjamé proches élargissent la clientèle."],
  ],
  figures: [["Lagune", "pêche et restauration"], ["Banco", "forêt voisine"], ["Proximité", "Plateau et Adjamé"]],
  dTitle: "Quartiers d'Attécoubé desservis", districts: ["Locodjro", "Agban", "Abobodoumé", "Santé", "Boribana", "Banco", "Mossikro"],
  dText: "J'accompagne les entreprises d'Attécoubé avec rendez-vous possible sur place.",
  cs: { t: "Exemple : un restaurant de poisson", c: "Un restaurant fréquenté par les habitués, peu connu des visiteurs.", a: ["Fiche Maps avec photos des plats", "Menu en ligne", "Réservation par WhatsApp", "Collecte d'avis"], g: "Objectif visé : apparaître sur « poisson braisé Attécoubé »." },
  faq: [
    ["Un petit restaurant a-t-il besoin de SEO ?", "Oui, les avis et les photos attirent de nouveaux clients."],
    ["Puis-je modifier ma fiche moi-même ?", "Oui, je vous montre comment."],
    ["Quel délai ?", "2 à 4 mois pour Maps."],
    ["Quel budget ?", "Devis détaillé selon votre projet."],
    ["Quels paiements ?", PAY],
  ],
  nearby: ["adjame", "yopougon", "plateau"],
});

export const bingerville = mk({
  ...P, slug: "bingerville", name: "Bingerville", inName: "à Bingerville",
  intro: [
    "Bingerville, ancienne capitale coloniale proche de Cocody, est une commune résidentielle en pleine croissance, avec jardin botanique, résidences, écoles privées et quartiers récents. De nombreuses familles et cadres s'y installent.",
    "Je suis Brou, consultant SEO freelance basé à Abidjan. J'aide les entreprises, promoteurs, écoles et commerces de Bingerville à apparaître sur Google et à toucher une clientèle qui s'agrandit.",
    "Devis sur mesure, suivi mensuel et WhatsApp.",
  ],
  economy: "L'immobilier, la construction, les écoles, la santé de proximité, la restauration et les commerces accompagnent l'arrivée de nouveaux habitants. Le jardin botanique et le cadre vert attirent aussi des visiteurs.",
  search: "On cherche « terrain Bingerville », « école Bingerville », « restaurant Bingerville », « agence immobilière Bingerville ». Les nouveaux arrivants cherchent tout sur leur téléphone.",
  sectors: [
    ["Immobilier et construction", "Promoteurs, agences et BTP."],
    ["Éducation", "Écoles privées et crèches."],
    ["Santé et bien-être", "Cliniques, pharmacies et salons."],
    ["Restauration et loisirs", "Restaurants, cafés et événements."],
    ["Commerce de proximité", "Boutiques et supermarchés."],
  ],
  services: [
    "Référencement Google : visibilité sur « métier + Bingerville » et l'immobilier.",
    "Création de site web : site soigné avec annonces et WhatsApp.",
    "Développement de logiciels : gestion de biens, d'inscriptions et de rendez-vous.",
    "Google Business Profile : fiche Maps pour capter les nouveaux habitants.",
    "Google Search Console : suivi des requêtes locales.",
    "Google Merchant Center : produits visibles dans Google.",
  ],
  why: [
    ["Une commune en expansion", "Chaque nouvel habitant cherche ses services en ligne."],
    ["Une clientèle de familles", "Écoles, santé et loisirs sont recherchés avant l'installation."],
    ["Une concurrence encore faible", "Un profil complet se démarque vite."],
  ],
  figures: [["Jardin botanique", "attrait local"], ["Croissance", "nouveaux quartiers"], ["Cocody", "voisin direct"]],
  dTitle: "Quartiers de Bingerville desservis", districts: ["Centre", "Santé", "Adjamé-Bingerville", "Akandjé", "Résidences", "Feh Kessé", "Eloka"],
  dText: "J'accompagne les entreprises de Bingerville avec rendez-vous possible sur place.",
  cs: { t: "Exemple : une école privée", c: "Une école qui recrute surtout par bouche-à-oreille.", a: ["Site avec programmes et tarifs", "Fiche Maps vérifiée", "Pré-inscription en ligne", "Avis de parents"], g: "Objectif visé : apparaître sur « école Bingerville »." },
  faq: [
    ["Une école a-t-elle besoin de SEO ?", "Oui, les parents recherchent en ligne avant de visiter."],
    ["Pouvez-vous promouvoir des terrains ?", "Oui, avec un site et des fiches détaillées."],
    ["Quel délai ?", "2 à 4 mois pour Maps."],
    ["Travaillez-vous sur place ?", "Oui, depuis Abidjan."],
    ["Quels paiements ?", PAY],
  ],
  nearby: ["cocody", "abidjan", "grand-bassam"],
});

export const songon = mk({
  ...P, slug: "songon", name: "Songon", inName: "à Songon",
  intro: [
    "Songon, commune de l'ouest d'Abidjan, mêle villages, plantations de palmiers et de cocotiers, zones industrielles et lotissements en pleine croissance le long de l'axe de Dabou. Elle accueille de nombreux nouveaux habitants et projets.",
    "Je suis Brou, consultant SEO freelance basé à Abidjan. J'aide les entreprises, commerces et promoteurs de Songon à être visibles sur Google auprès d'une population qui s'agrandit vite.",
    "Devis sur mesure, suivi mensuel et WhatsApp.",
  ],
  economy: "Agriculture, usines, lotissements et petits commerces dynamisent la commune. De nombreux travailleurs d'Abidjan y habitent, ce qui entraîne des besoins en commerces, transports et services.",
  search: "On cherche « terrain Songon », « boutique Songon », « restaurant Songon », « livraison Songon Abidjan ». La clientèle est surtout mobile, avec une forte demande de proximité.",
  sectors: [
    ["Immobilier et lotissements", "Promoteurs et agences."],
    ["Agriculture et industrie", "Plantations et usines."],
    ["Commerce de proximité", "Boutiques et supermarchés."],
    ["Restauration", "Maquis et traiteurs."],
    ["Transport et livraison", "Navettes et coursiers."],
  ],
  services: [
    "Référencement Google : visibilité sur « métier + Songon » et sur les lotissements.",
    "Création de site web : site léger avec WhatsApp.",
    "Développement de logiciels : stocks, livraisons et gestion de lots.",
    "Google Business Profile : fiche Maps pour être trouvé dans les nouveaux quartiers.",
    "Google Search Console : suivi mensuel.",
    "Google Merchant Center : produits visibles dans Google.",
  ],
  why: [
    ["Des quartiers neufs", "Les nouveaux habitants n'ont pas encore leurs habitudes : Google les guide."],
    ["Une zone en croissance", "Le marché local s'agrandit chaque année."],
    ["Peu de concurrence en ligne", "Une fiche soignée suffit souvent pour passer devant."],
  ],
  figures: [["Axe de Dabou", "croissance soutenue"], ["Lotissements", "demande forte"], ["Abidjan", "voisin immédiat"]],
  dTitle: "Zones de Songon desservies", districts: ["Songon-Kassemblé", "Songon-Agban", "Songon-Dagbé", "M'Bratté", "Belleville", "Résidentiel"],
  dText: "J'accompagne les entreprises de Songon avec rendez-vous possible sur place.",
  cs: { t: "Exemple : un promoteur de lotissements", c: "Un promoteur qui vend surtout par réseau.", a: ["Site avec plans de lotissements", "Fiche Maps vérifiée", "Contact par WhatsApp", "Pages par type de lot"], g: "Objectif visé : apparaître sur « terrain Songon »." },
  faq: [
    ["Puis-je promouvoir un lotissement ?", "Oui, avec un site structuré."],
    ["Quel délai ?", "3 à 6 mois pour l'immobilier."],
    ["Travaillez-vous sur place ?", "Oui, depuis Abidjan."],
    ["Un petit commerce peut-il profiter du SEO ?", "Oui, la fiche Maps est efficace."],
    ["Quels paiements ?", PAY],
  ],
  nearby: ["yopougon", "dabou", "abidjan"],
});
