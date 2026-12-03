import { mk } from "./build";

const P = { kind: "commune" as const, parent: "abidjan" };
const PAY = "Orange Money, MTN Money, Moov Money, Wave ou virement.";

export const treichville = mk({
  ...P, slug: "treichville", name: "Treichville", inName: "à Treichville",
  intro: [
    "Treichville est la commune historique du commerce et des loisirs d'Abidjan : port autonome, marché, grandes artères, clubs, hôtels, palais des sports et zone 3. Elle fait le lien entre le Plateau et Marcory.",
    "Je suis Brou, consultant SEO freelance basé à Abidjan. J'aide les transitaires, commerçants, hôtels et restaurants de Treichville à apparaître sur Google auprès de clients locaux et professionnels.",
    "Devis sur mesure, suivi mensuel et WhatsApp.",
  ],
  economy: "Le port, les entrepôts, les transitaires et les armateurs côtoient commerces, marché, hôtellerie et vie nocturne. Les services portuaires et le négoce font de Treichville un pôle B2B autant que grand public.",
  search: "Les recherches vont de « transitaire Treichville » à « hôtel Treichville », « marché de Treichville » ou « magasin de pièces ». Les clients professionnels veulent des références claires et un contact direct.",
  sectors: [
    ["Port et transit", "Transitaires, manutention et logistique."],
    ["Commerce de gros et détail", "Grossistes, boutiques et pièces détachées."],
    ["Hôtellerie et loisirs", "Hôtels, clubs et salles."],
    ["Restauration", "Maquis et restaurants de quartier."],
    ["Services", "Banques de proximité, agences et ateliers."],
  ],
  services: [
    "Référencement Google : visibilité sur « métier + Treichville » et sur les requêtes portuaires.",
    "Création de site web : site clair pour transitaires, grossistes et hôtels.",
    "Développement de logiciels : suivi de dossiers, de stocks et de flotte.",
    "Google Business Profile : fiche Maps pour apparaître près du port et du marché.",
    "Google Search Console : suivi mensuel des requêtes.",
    "Google Merchant Center : produits visibles dans Google.",
  ],
  why: [
    ["Un lien direct avec le port", "Des professionnels cherchent des prestataires fiables en ligne."],
    ["Un commerce très dense", "Se démarquer en ligne attire une clientèle que la rue ne suffit pas à capter."],
    ["Une vie nocturne", "Les établissements de sortie vivent de leur réputation en ligne."],
  ],
  figures: [["Port", "pôle logistique"], ["Marché", "affluence quotidienne"], ["Lien Plateau-Marcory", "commune centrale"]],
  dTitle: "Zones de Treichville desservies", districts: ["Zone 1", "Zone 2", "Zone 3", "Avenue 7", "Arras", "Belleville", "Port"],
  dText: "J'accompagne les entreprises de Treichville avec rendez-vous possible sur place.",
  cs: { t: "Exemple : un transitaire du port", c: "Un transitaire qui travaille uniquement par réseau.", a: ["Site avec services d'import et d'export", "Fiche Maps vérifiée", "Pages par marchandise", "Formulaire de devis"], g: "Objectif visé : être trouvé sur « transitaire Abidjan Treichville »." },
  faq: [
    ["Le SEO convient-il à un transitaire ?", "Oui, les clients vérifient en ligne avant de contacter."],
    ["Pouvez-vous gérer plusieurs agences ?", "Oui."],
    ["Quel délai ?", "3 à 6 mois en B2B."],
    ["Intervenez-vous sur place ?", "Oui, depuis Abidjan."],
    ["Quels paiements ?", PAY],
  ],
  nearby: ["plateau", "marcory", "port-bouet"],
});

export const koumassi = mk({
  ...P, slug: "koumassi", name: "Koumassi", inName: "à Koumassi",
  intro: [
    "Koumassi est une grande commune populaire de l'est d'Abidjan, à la fois résidentielle, commerçante et industrielle. Ses marchés, ses ateliers et ses quartiers très denses en font un bassin de clientèle considérable.",
    "Je suis Brou, consultant SEO freelance basé à Abidjan. J'aide les commerçants, artisans, restaurateurs et prestataires de Koumassi à être visibles sur Google et à recevoir plus d'appels.",
    "Devis sur mesure, suivi mensuel et WhatsApp.",
  ],
  economy: "Commerces, artisans, transporteurs, entreprises de la zone industrielle voisine et marchés très fréquentés soutiennent la commune. Les services de proximité (coiffure, couture, réparation, restauration) sont nombreux.",
  search: "On cherche « maquis Koumassi », « plombier Koumassi », « couturier Koumassi », « livraison Koumassi ». Le mobile domine, les avis et la proximité comptent, WhatsApp est le premier canal.",
  sectors: [
    ["Commerce et marchés", "Boutiques, vente en gros et détail."],
    ["Artisanat et réparation", "Couture, mécanique, plomberie, électricité."],
    ["Restauration", "Maquis, grilleurs et traiteurs."],
    ["Industrie légère et transport", "Ateliers, transporteurs et dépôts."],
    ["Éducation et santé de proximité", "Écoles privées, pharmacies et cliniques."],
  ],
  services: [
    "Référencement Google : visibilité sur « métier + Koumassi » et sur les quartiers.",
    "Création de site web : site léger, mobile et WhatsApp.",
    "Développement de logiciels : caisses, stocks et suivi de livraisons.",
    "Google Business Profile : fiche Maps pour capter la clientèle de proximité.",
    "Google Search Console : suivi mensuel.",
    "Google Merchant Center : produits visibles dans Google.",
  ],
  why: [
    ["Un grand bassin d'habitants", "Chaque quartier représente des milliers de clients potentiels."],
    ["Des recherches de proximité", "Les clients veulent le plus proche, tout de suite."],
    ["Une faible concurrence en ligne", "Les fiches complètes sont encore rares."],
  ],
  figures: [["Commune dense", "est d'Abidjan"], ["Artisans", "forte présence"], ["Marchés", "affluence élevée"]],
  dTitle: "Quartiers de Koumassi desservis", districts: ["Remblais", "Grand Campement", "Sicogi", "Prodomo", "Soweto", "Fanny", "Zone industrielle"],
  dText: "J'accompagne les entreprises de Koumassi avec rendez-vous possible sur place.",
  cs: { t: "Exemple : un couturier de quartier", c: "Un couturier talentueux dont la clientèle vient uniquement du bouche-à-oreille.", a: ["Fiche Maps avec photos des réalisations", "Page de modèles et tarifs", "Commande par WhatsApp", "Avis clients"], g: "Objectif visé : apparaître sur « couturier Koumassi »." },
  faq: [
    ["Un artisan a-t-il besoin de SEO ?", "Oui, de plus en plus de clients cherchent en ligne avant d'appeler."],
    ["Puis-je afficher mes réalisations ?", "Oui, galerie photo et avis."],
    ["Quel délai ?", "2 à 4 mois pour Maps."],
    ["Travaillez-vous avec les petits budgets ?", "Oui, avec des formules adaptées."],
    ["Quels paiements ?", PAY],
  ],
  nearby: ["marcory", "port-bouet", "treichville"],
});

export const portBouet = mk({
  ...P, slug: "port-bouet", name: "Port-Bouët", inName: "à Port-Bouët",
  intro: [
    "Port-Bouët est la commune de l'aéroport international Félix Houphouët-Boigny, des plages de Vridi et de grandes zones d'activité. Voyageurs, équipages, entreprises de fret et habitants s'y croisent chaque jour.",
    "Je suis Brou, consultant SEO freelance basé à Abidjan. J'aide les hôtels, restaurants de plage, transporteurs et commerces de Port-Bouët à apparaître sur Google auprès des voyageurs et des habitants.",
    "Devis sur mesure, suivi mensuel et WhatsApp.",
  ],
  economy: "L'aéroport, la zone industrielle de Vridi, le fret, l'hôtellerie et la restauration balnéaire font vivre la commune. Les plages attirent les week-ends et les entreprises de logistique emploient de nombreux habitants.",
  search: "On cherche « hôtel près de l'aéroport », « restaurant plage Vridi », « transport aéroport Abidjan », « location de voiture aéroport ». Les voyageurs cherchent en français comme en anglais, souvent à la dernière minute.",
  sectors: [
    ["Hôtellerie aéroportuaire", "Hôtels et résidences près de l'aéroport."],
    ["Plage et loisirs", "Restaurants et clubs de Vridi."],
    ["Fret et logistique", "Transitaires, entrepôts et transporteurs."],
    ["Location et transport", "Voitures, taxis et navettes."],
    ["Commerce local", "Boutiques et services de proximité."],
  ],
  services: [
    "Référencement Google : visibilité sur « près de l'aéroport » et « Vridi ».",
    "Création de site web : site bilingue, rapide, avec réservation.",
    "Développement de logiciels : réservation, flotte et logistique.",
    "Google Business Profile : fiche Maps pour capter les voyageurs en transit.",
    "Google Search Console : suivi des recherches de voyageurs.",
    "Google Merchant Center : produits visibles dans Google.",
  ],
  why: [
    ["Des voyageurs qui décident vite", "Ils comparent sur Maps en quelques minutes."],
    ["Une clientèle internationale", "Un contenu en anglais élargit le public."],
    ["Un lien plage et fret", "Deux clientèles très différentes à servir en ligne."],
  ],
  figures: [["Aéroport", "porte d'entrée du pays"], ["Vridi", "plages et loisirs"], ["Fret", "activité logistique"]],
  dTitle: "Zones de Port-Bouët desservies", districts: ["Vridi", "Gonzagueville", "Adjouffou", "Jean-Folly", "Aéroport", "Anani", "Zone industrielle"],
  dText: "J'accompagne les entreprises de Port-Bouët avec rendez-vous possible sur place.",
  cs: { t: "Exemple : un hôtel proche de l'aéroport", c: "Un hôtel qui dépend d'agences de voyages.", a: ["Fiche Maps avec navette et photos", "Pages en français et en anglais", "Réservation directe par WhatsApp", "Gestion des avis"], g: "Objectif visé : apparaître sur « hôtel près aéroport Abidjan »." },
  faq: [
    ["Faites-vous des pages en anglais ?", "Oui, indispensables pour les voyageurs."],
    ["Le SEO aide-t-il un restaurant de plage ?", "Oui, surtout le week-end."],
    ["Quel délai ?", "2 à 4 mois pour Maps."],
    ["Puis-je recevoir des réservations directes ?", "Oui, par WhatsApp ou formulaire."],
    ["Quels paiements ?", PAY],
  ],
  nearby: ["marcory", "koumassi", "treichville"],
});

export const abobo = mk({
  ...P, slug: "abobo", name: "Abobo", inName: "à Abobo",
  intro: [
    "Abobo est la grande commune du nord d'Abidjan, très peuplée et très commerçante. Ses marchés, ses ateliers, ses quartiers comme Anonkoua-Kouté, PK 18 ou Abobo-Baoulé en font un immense bassin de consommateurs et de petits entrepreneurs.",
    "Je suis Brou, consultant SEO freelance basé à Abidjan. J'aide les commerçants, artisans, restaurateurs et prestataires d'Abobo à être visibles sur Google et à capter la clientèle locale.",
    "Devis sur mesure, suivi mensuel et WhatsApp.",
  ],
  economy: "Commerce de gros et de détail, artisanat, transport et petits services dominent. Les marchés d'Abobo et la gare routière attirent des clients de toute la périphérie nord. De nombreux jeunes entrepreneurs y lancent des activités.",
  search: "On cherche « mécanicien Abobo », « restaurant Abobo », « boutique de vêtements Abobo », « livraison Abobo ». La clientèle est jeune, mobile, très sensible aux avis et au prix.",
  sectors: [
    ["Commerce", "Boutiques, grossistes et marchés."],
    ["Artisanat", "Mécaniciens, couturiers, menuisiers."],
    ["Restauration", "Maquis, grilleurs et traiteurs."],
    ["Transport", "Gares routières et taxis."],
    ["Éducation et santé", "Écoles privées, pharmacies, cliniques."],
  ],
  services: [
    "Référencement Google : visibilité sur « métier + Abobo » et sur les quartiers.",
    "Création de site web : site léger, rapide et WhatsApp.",
    "Développement de logiciels : caisses, stocks et livraisons.",
    "Google Business Profile : fiche Maps pour être trouvé par les habitants.",
    "Google Search Console : suivi mensuel des requêtes.",
    "Google Merchant Center : produits visibles dans Google.",
  ],
  why: [
    ["Un très grand marché local", "Plus d'un million d'habitants en périphérie nord."],
    ["Des jeunes très connectés", "Ils cherchent tout sur leur téléphone."],
    ["Une concurrence en ligne encore faible", "Beaucoup d'entreprises n'ont pas de fiche."],
  ],
  figures: [["Commune très peuplée", "nord d'Abidjan"], ["Jeunesse", "clientèle connectée"], ["Marchés", "forte affluence"]],
  dTitle: "Quartiers d'Abobo desservis", districts: ["Anonkoua-Kouté", "PK 18", "Abobo-Baoulé", "Avocatier", "Sagbé", "Plaque 1", "Samanké", "Akeikoi"],
  dText: "J'accompagne les entreprises d'Abobo avec rendez-vous possible sur place.",
  cs: { t: "Exemple : un garage mécanique", c: "Un garage compétent mais seulement connu dans son voisinage.", a: ["Fiche Maps avec photos de l'atelier", "Page de services et tarifs", "Devis par WhatsApp", "Avis clients"], g: "Objectif visé : apparaître sur « mécanicien Abobo »." },
  faq: [
    ["Un garage a-t-il besoin de SEO ?", "Oui, la recherche « garage près de moi » est très courante."],
    ["Puis-je gérer ma fiche moi-même ?", "Oui, je vous montre comment la maintenir."],
    ["Quel délai ?", "2 à 4 mois pour Maps."],
    ["Quel budget ?", "Devis sur mesure, formules adaptées."],
    ["Quels paiements ?", PAY],
  ],
  nearby: ["adjame", "yopougon", "cocody"],
});
