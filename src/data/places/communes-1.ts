import { mk } from "./build";

const P = { kind: "commune" as const, parent: "abidjan" };
const PAY = "Orange Money, MTN Money, Moov Money, Wave ou virement.";

export const cocody = mk({
  ...P, slug: "cocody", name: "Cocody", inName: "à Cocody",
  intro: [
    "Cocody est la commune résidentielle et d'affaires haut de gamme d'Abidjan : Riviera, Angré, II Plateaux, Deux Plateaux Vallons, Danga, Saint-Jean et l'université Félix Houphouët-Boigny. Sa clientèle est exigeante, connectée et prête à payer pour la qualité.",
    "Je suis Brou, consultant SEO freelance basé à Abidjan. J'aide les cliniques, restaurants, agences immobilières, cabinets et boutiques de Cocody à apparaître en tête sur Google et Maps face à une concurrence forte.",
    "Devis sur mesure, plan clair et suivi mensuel, avec rendez-vous possible à Cocody.",
  ],
  economy: "Cocody concentre sièges d'entreprises, ambassades, cliniques privées, écoles internationales, centres commerciaux et immobilier de standing. La restauration, les loisirs, les salons de beauté et le coworking s'y développent vite autour de la Riviera et des Deux Plateaux.",
  search: "Les habitants et expatriés cherchent « clinique Cocody », « restaurant Riviera », « agence immobilière Deux Plateaux », « école bilingue Cocody ». Ils comparent photos, avis et notes, et utilisent beaucoup WhatsApp. La concurrence en ligne est la plus élevée d'Abidjan.",
  sectors: [
    ["Santé et bien-être", "Cliniques, cabinets, spas et instituts : pages par spécialité et prise de rendez-vous."],
    ["Restauration et loisirs", "Restaurants, cafés et bars : menu, photos, avis."],
    ["Immobilier haut de gamme", "Agences et promoteurs : annonces par quartier."],
    ["Éducation", "Écoles, universités privées et centres de langues."],
    ["Services aux entreprises", "Cabinets, agences et coworking."],
  ],
  services: [
    "Référencement Google : positionnement sur « métier + Cocody » ou « + Riviera, Angré, II Plateaux ».",
    "Création de site web : site premium rapide, adapté à une clientèle exigeante et bilingue si besoin.",
    "Développement de logiciels : prise de rendez-vous, CRM et facturation pour cliniques et agences.",
    "Google Business Profile : fiche Maps optimisée pour dominer le pack local à Cocody.",
    "Google Search Console : suivi fin des requêtes dans un marché très concurrentiel.",
    "Google Merchant Center : produits de boutiques et marques visibles dans Google.",
  ],
  why: [
    ["Une concurrence forte", "Seules les fiches complètes, récentes et bien notées sortent du lot."],
    ["Une clientèle à fort pouvoir d'achat", "Un client capté vaut plus : l'investissement SEO est vite rentable."],
    ["Un public connecté", "Expatriés et cadres comparent systématiquement en ligne."],
  ],
  figures: [["Commune", "résidentielle et d'affaires"], ["Riviera, Angré, Deux Plateaux", "pôles très recherchés"], ["Clientèle", "exigeante et connectée"]],
  dTitle: "Quartiers de Cocody desservis", districts: ["Riviera", "Angré", "II Plateaux", "Danga", "Saint-Jean", "Blockhauss", "Ambassades", "Palmeraie"],
  dText: "J'accompagne les entreprises de tous les quartiers de Cocody, avec rendez-vous sur place possible.",
  cs: { t: "Exemple : une clinique de quartier", c: "Une clinique bien équipée mais noyée parmi de nombreux concurrents.", a: ["Fiche Maps complétée par spécialité", "Pages par service et par médecin", "Prise de rendez-vous en ligne", "Gestion des avis"], g: "Objectif visé : entrer dans le top 3 du pack local pour « clinique Cocody »." },
  faq: [
    ["La concurrence à Cocody rend-elle le SEO inutile ?", "Au contraire : plus le marché est dense, plus la visibilité en ligne fait la différence."],
    ["Pouvez-vous m'aider sur « restaurant Riviera » ?", "Oui, avec fiche Maps, photos, menu et collecte d'avis."],
    ["Puis-je vous rencontrer à Cocody ?", "Oui, je suis basé à Abidjan."],
    ["Quel délai pour des résultats ?", "3 à 6 mois sur les requêtes très concurrentielles."],
    ["Quels paiements ?", PAY],
  ],
  nearby: ["plateau", "marcory", "bingerville"],
});

export const plateau = mk({
  ...P, slug: "plateau", name: "Plateau", inName: "au Plateau",
  intro: [
    "Le Plateau est le cœur administratif et financier d'Abidjan : tours de bureaux, banques, ministères, cabinets d'avocats, assurances et grandes entreprises. Les décideurs s'y rendent chaque jour et cherchent des prestataires fiables, souvent sur Google, depuis leur téléphone.",
    "Je suis Brou, consultant SEO freelance basé à Abidjan. J'aide les cabinets, restaurants d'affaires, hôtels et prestataires B2B du Plateau à être trouvés par les entreprises et à générer des demandes de devis qualifiées.",
    "Devis sur mesure, suivi mensuel et rendez-vous possible au Plateau.",
  ],
  economy: "Le Plateau abrite sièges bancaires, administrations, grandes entreprises, hôtels d'affaires et ambassades. La restauration de midi, le conseil, le juridique, le recrutement et les services informatiques y prospèrent. La clientèle est professionnelle et pressée.",
  search: "Les recherches sont souvent B2B : « cabinet comptable Plateau », « traiteur entreprise Abidjan », « avocat d'affaires Abidjan », « hôtel Plateau ». Le décideur veut un site sérieux, des références claires et un contact direct.",
  sectors: [
    ["Conseil et services B2B", "Cabinets, agences et consultants : pages métier et études de cas."],
    ["Finance et assurance", "Courtiers, cabinets et conseillers : confiance et conformité."],
    ["Hôtellerie d'affaires", "Hôtels et salles de réunion : séminaires et séjours pro."],
    ["Restauration de midi", "Restaurants et traiteurs pour bureaux."],
    ["Juridique et administratif", "Avocats, notaires et huissiers."],
  ],
  services: [
    "Référencement Google : visibilité sur les requêtes B2B de la capitale économique.",
    "Création de site web : site corporate sobre, rapide et crédible.",
    "Développement de logiciels : portails clients, devis et facturation.",
    "Google Business Profile : fiche Maps pour être trouvé dans les tours et les rues du Plateau.",
    "Google Search Console : suivi des requêtes professionnelles et des pages stratégiques.",
    "Google Merchant Center : catalogue de produits pour les entreprises, selon le secteur.",
  ],
  why: [
    ["Des décideurs pressés", "Ils choisissent les prestataires dont le site rassure en quelques secondes."],
    ["Une clientèle B2B", "Un contrat gagné rapporte beaucoup : les requêtes précises valent cher."],
    ["Une forte concurrence de cabinets", "Seule une présence soignée permet d'exister."],
  ],
  figures: [["Centre d'affaires", "d'Abidjan"], ["B2B", "clientèle professionnelle"], ["Banques", "et grandes entreprises"]],
  dTitle: "Zones du Plateau desservies", districts: ["Plateau Centre", "Plateau Dokui", "Avenue Franchet d'Esperey", "Boulevard de la République", "Cathédrale", "Rue du Commerce"],
  dText: "J'accompagne les entreprises du Plateau avec rendez-vous possible sur place.",
  cs: { t: "Exemple : un cabinet comptable", c: "Un cabinet réputé mais qui reçoit ses clients uniquement par recommandation.", a: ["Site corporate avec pages métier", "Fiche Maps vérifiée", "Articles sur la fiscalité en Côte d'Ivoire", "Formulaire de rendez-vous"], g: "Objectif visé : être trouvé sur « cabinet comptable Abidjan Plateau »." },
  faq: [
    ["Le SEO convient-il aux cabinets B2B ?", "Oui, car les décideurs cherchent d'abord sur Google."],
    ["Faut-il un blog ?", "Utile pour démontrer l'expertise et capter des requêtes précises."],
    ["Pouvez-vous gérer mon site en anglais ?", "Oui, avec les balises de langue adaptées."],
    ["Quel délai ?", "3 à 6 mois en B2B."],
    ["Quels paiements ?", PAY],
  ],
  nearby: ["cocody", "treichville", "adjame"],
});

export const yopougon = mk({
  ...P, slug: "yopougon", name: "Yopougon", inName: "à Yopougon",
  intro: [
    "Yopougon est la plus peuplée des communes d'Abidjan et l'un des grands centres de la vie populaire : maquis, marchés, zone industrielle, ateliers, écoles et commerces de toutes tailles. Sa clientèle est immense et très mobile.",
    "Je suis Brou, consultant SEO freelance basé à Abidjan. J'aide les commerçants, restaurateurs, artisans et prestataires de Yopougon à être visibles sur Google et à convertir les recherches locales en appels et en visites.",
    "Devis sur mesure, plan simple et suivi mensuel avec WhatsApp.",
  ],
  economy: "Yopougon réunit la zone industrielle, des milliers de commerces, de nombreux ateliers, des maquis réputés et un marché très actif. L'économie informelle est forte, les artisans nombreux et la demande en services de proximité quasi permanente.",
  search: "On y cherche « maquis Yopougon », « garage Yopougon », « coiffure Siporex », « livraison Niangon ». Le mobile est roi, les avis comptent, et un bouton WhatsApp convertit mieux que n'importe quel formulaire.",
  sectors: [
    ["Restauration et maquis", "Maquis, restaurants de rue et traiteurs : menu et avis."],
    ["Artisanat et ateliers", "Garages, menuisiers, couturiers : galerie et devis par WhatsApp."],
    ["Commerce de proximité", "Boutiques, marchés, vente en ligne."],
    ["Industrie et logistique", "Entreprises de la zone industrielle."],
    ["Services de proximité", "Coiffure, santé, éducation, transport."],
  ],
  services: [
    "Référencement Google : visibilité sur « métier + Yopougon » et sur les quartiers (Niangon, Siporex, Sicogi).",
    "Création de site web : site léger, mobile et WhatsApp.",
    "Développement de logiciels : caisses, stocks et livraisons sur mesure.",
    "Google Business Profile : fiche Maps pour capter la clientèle du quartier.",
    "Google Search Console : suivi des requêtes locales.",
    "Google Merchant Center : produits de boutiques visibles dans Google.",
  ],
  why: [
    ["Un très grand bassin de clients", "Même une niche très locale touche des milliers de personnes."],
    ["Une forte demande de proximité", "Les clients cherchent le plus proche, vite, sur leur téléphone."],
    ["Peu de fiches bien tenues", "Un profil complet prend facilement la première place."],
  ],
  figures: [["Plus grande commune", "d'Abidjan"], ["Zone industrielle", "emplois et fournisseurs"], ["Mobile", "canal principal"]],
  dTitle: "Quartiers de Yopougon desservis", districts: ["Niangon", "Siporex", "Sicogi", "Selmer", "Millionnaire", "Maroc", "Port-Bouët 2", "Toit Rouge", "Banco"],
  dText: "J'accompagne les entreprises de tous les quartiers de Yopougon, avec rendez-vous possible sur place.",
  cs: { t: "Exemple : un maquis de Niangon", c: "Un maquis très fréquenté mais peu présent sur Maps.", a: ["Fiche Maps avec menu et photos", "Horaires et événements à jour", "Réservation par WhatsApp", "Collecte d'avis"], g: "Objectif visé : apparaître sur « maquis Niangon » et « maquis Yopougon »." },
  faq: [
    ["Mon maquis a-t-il besoin de SEO ?", "Oui, la fiche Maps est souvent décisive."],
    ["Pouvez-vous m'aider pour mon atelier ?", "Oui, avec photos, avis et devis par WhatsApp."],
    ["Quel délai ?", "2 à 4 mois pour Maps."],
    ["Quel budget prévoir ?", "Devis adapté à votre activité."],
    ["Quels paiements ?", PAY],
  ],
  nearby: ["abobo", "adjame", "attecoube"],
});

export const marcory = mk({
  ...P, slug: "marcory", name: "Marcory", inName: "à Marcory",
  intro: [
    "Marcory est une commune vivante du sud d'Abidjan, connue pour la Zone 4, la Biétry, Anoumabo et la proximité de l'aéroport. Bars, restaurants, hôtels, concessions automobiles et agences de services y côtoient des quartiers résidentiels.",
    "Je suis Brou, consultant SEO freelance basé à Abidjan. J'aide les restaurants, hôtels, agences et commerces de Marcory à apparaître sur Google auprès des habitants, des expatriés et des voyageurs.",
    "Devis sur mesure, suivi mensuel et WhatsApp.",
  ],
  economy: "La Zone 4 concentre restaurants, bureaux, showrooms et industrie légère. L'hôtellerie liée à l'aéroport et le commerce de détail animent la commune. Beaucoup d'expatriés et de professionnels y vivent et y travaillent.",
  search: "On cherche « restaurant Zone 4 », « hôtel Marcory », « concession voiture Marcory », « salon de coiffure Biétry ». Les voyageurs de l'aéroport cherchent hébergement et transport, parfois en anglais.",
  sectors: [
    ["Restauration et sorties", "Restaurants, bars et traiteurs de la Zone 4."],
    ["Hôtellerie", "Hôtels et résidences près de l'aéroport."],
    ["Automobile", "Concessions, garages et pièces."],
    ["Services et bureaux", "Agences et prestataires de la Zone 4."],
    ["Commerce de détail", "Boutiques et supermarchés."],
  ],
  services: [
    "Référencement Google : visibilité sur « métier + Marcory » et « Zone 4 ».",
    "Création de site web : site moderne, bilingue si besoin.",
    "Développement de logiciels : réservations, stocks et facturation.",
    "Google Business Profile : fiche Maps pour capter les passants et les voyageurs.",
    "Google Search Console : suivi des requêtes locales.",
    "Google Merchant Center : produits visibles dans Google.",
  ],
  why: [
    ["Un public expatrié", "Les voyageurs et expatriés cherchent en ligne, parfois en anglais."],
    ["Une zone de sorties", "Restaurants et bars dépendent de la réputation en ligne."],
    ["Un voisinage de l'aéroport", "Hôtels et transports captent les recherches de dernière minute."],
  ],
  figures: [["Zone 4", "pôle de sorties et de bureaux"], ["Aéroport", "voisinage direct"], ["Expatriés", "clientèle internationale"]],
  dTitle: "Quartiers de Marcory desservis", districts: ["Zone 4", "Biétry", "Anoumabo", "Résidentiel", "Marcory Sans Fil", "Remblais", "Champroux"],
  dText: "J'accompagne les entreprises de Marcory avec rendez-vous possible sur place.",
  cs: { t: "Exemple : un restaurant de la Zone 4", c: "Un restaurant apprécié mais invisible face à une très forte concurrence.", a: ["Fiche Maps complète avec photos", "Menu bilingue", "Réservation par WhatsApp", "Gestion des avis"], g: "Objectif visé : top 3 sur « restaurant Zone 4 »." },
  faq: [
    ["La Zone 4 est très concurrentielle : le SEO a-t-il un sens ?", "Oui, c'est justement là que la visibilité en ligne fait la différence."],
    ["Faites-vous des pages en anglais ?", "Oui, pour les expatriés et voyageurs."],
    ["Quel délai ?", "3 à 6 mois sur les requêtes très concurrentielles."],
    ["Pouvez-vous gérer mon hôtel ?", "Oui, fiche, site et avis."],
    ["Quels paiements ?", PAY],
  ],
  nearby: ["treichville", "port-bouet", "koumassi"],
});
