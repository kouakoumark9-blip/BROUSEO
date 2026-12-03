import { mk } from "./build";

const MOB = "Orange Money, Moov Money, Wave ou virement.";
const F = (c: string) => `Je suis Brou, consultant SEO freelance. J'accompagne à distance les entreprises ${c} pour qu'elles apparaissent sur Google quand leurs clients les cherchent.`;
const END = "Devis sur mesure, plan d'action clair et suivi mensuel par WhatsApp et visioconférence.";

export const bamako = mk({
  slug: "bamako", name: "Bamako", inName: "à Bamako", kind: "capitale", country: ["mali", "Mali", "fr-ML"],
  intro: [
    "Bamako, capitale du Mali, s'étend de part et d'autre du fleuve Niger et réunit l'essentiel de l'activité économique du pays : administrations, banques, commerce, artisanat, transport et services. C'est aussi une ville jeune, très mobile, où WhatsApp et Orange Money font partie du quotidien.",
    F("de Bamako, du Grand Marché à l'ACI 2000"),
    END,
  ],
  economy: "Commerce de gros et de détail, banques, télécommunications, construction, transport et artisanat structurent l'économie de la capitale. Le marché de Médina Coura, le Grand Marché et les zones de Badalabougou et d'ACI 2000 concentrent l'activité. L'agriculture, l'or et le coton alimentent le négoce.",
  search: "Les Bamakois cherchent « restaurant Bamako », « clinique Bamako », « agence immobilière ACI 2000 », « école Badalabougou », en français, parfois avec des mots bambara. Le mobile domine, l'accès au réseau peut varier : un site léger et un bouton WhatsApp sont essentiels.",
  sectors: [
    ["Commerce et négoce", "Grossistes, boutiques et importateurs : catalogue et contact direct."],
    ["Immobilier et construction", "Agences et promoteurs d'ACI 2000, Hamdallaye et Kalaban."],
    ["Santé et éducation", "Cliniques, pharmacies, écoles et universités privées."],
    ["Hôtellerie et restauration", "Hôtels, restaurants et événementiel."],
    ["Services aux entreprises", "Cabinets, ONG, agences et prestataires."],
  ],
  services: [
    "Référencement Google : visibilité sur « métier + Bamako » et sur les quartiers (ACI 2000, Badalabougou, Hamdallaye).",
    "Création de site web : site léger, rapide même en réseau moyen, avec Orange Money et WhatsApp.",
    "Développement de logiciels : stocks, facturation et suivi de livraisons.",
    "Google Business Profile : fiche Maps pour apparaître dans les quartiers de Bamako.",
    "Google Search Console : suivi des requêtes maliennes.",
    "Google Merchant Center : produits visibles dans Google, selon l'éligibilité du pays.",
  ],
  why: [
    ["Une capitale très peuplée", "Des millions d'habitants cherchent produits et services en ligne."],
    ["Un commerce actif", "Les entreprises qui apparaissent sur Google captent des clients au-delà de leur quartier."],
    ["Un marché mobile", "Orange Money et WhatsApp facilitent la conversion sur téléphone."],
  ],
  figures: [["Capitale", "du Mali"], ["Niger", "fleuve et axes de transport"], ["Orange Money", "paiement mobile courant"]],
  dTitle: "Quartiers de Bamako desservis", districts: ["ACI 2000", "Badalabougou", "Hamdallaye", "Médina Coura", "Hippodrome", "Kalaban Coura", "Magnambougou", "Baco Djicoroni"],
  dText: "J'accompagne les entreprises de Bamako et de ses communes, entièrement à distance.",
  cs: { t: "Exemple : une agence immobilière d'ACI 2000", c: "Une agence active par réseau mais peu visible en ligne.", a: ["Site avec fiches de biens et plans", "Fiche Maps vérifiée", "Pages par quartier", "Contact par WhatsApp"], g: "Objectif visé : apparaître sur « agence immobilière Bamako » et « villa ACI 2000 »." },
  faq: [
    ["Pouvez-vous travailler pour le Mali depuis la Côte d'Ivoire ?", "Oui, tout se fait à distance, avec appels et WhatsApp."],
    ["Mon réseau est parfois instable, est-ce un souci ?", "Je crée des sites légers qui chargent vite."],
    ["Puis-je payer par Orange Money ?", "Oui, ainsi que Moov Money et virement."],
    ["Faut-il écrire en bambara ?", "Le français suffit souvent ; certains mots clés locaux peuvent s'ajouter."],
    ["Quel délai pour des résultats ?", "2 à 4 mois pour Maps, plus pour des requêtes disputées."],
  ],
  nearby: ["mali", "ouagadougou", "conakry"],
});

export const ouagadougou = mk({
  slug: "ouagadougou", name: "Ouagadougou", inName: "à Ouagadougou", kind: "capitale", country: ["burkina-faso", "Burkina Faso", "fr-BF"],
  intro: [
    "Ouagadougou, capitale du Burkina Faso, est un centre administratif, universitaire, culturel et commercial majeur du Sahel. Ville de deux-roues, de marchés, de festivals et de start-up, elle compte une clientèle jeune très connectée.",
    F("de Ouagadougou, de Ouaga 2000 à Gounghin"),
    END,
  ],
  economy: "Administrations, ONG, banques, commerce, artisanat (bronze, cuir), transport et télécommunications forment le tissu économique. L'université, les écoles privées et les festivals comme le FESPACO nourrissent la demande de services. Le coton, l'or et l'élevage soutiennent le commerce.",
  search: "On cherche « hôtel Ouagadougou », « restaurant Ouaga 2000 », « clinique Ouagadougou », « agence de voyage Ouagadougou ». Les internautes comparent sur mobile, en français, avec une forte utilisation d'Orange Money et de Moov Money.",
  sectors: [
    ["Hôtellerie et événementiel", "Hôtels, séminaires et festivals."],
    ["Éducation et formation", "Universités privées, écoles et centres de formation."],
    ["Commerce et artisanat", "Boutiques, cuir, bronze, textile."],
    ["Santé", "Cliniques, pharmacies et laboratoires."],
    ["Services aux entreprises et ONG", "Cabinets, agences et consultants."],
  ],
  services: [
    "Référencement Google : visibilité sur « métier + Ouagadougou » et sur les quartiers.",
    "Création de site web : site rapide avec Orange Money, Moov Money et WhatsApp.",
    "Développement de logiciels : gestion de stocks, d'inscriptions et de facturation.",
    "Google Business Profile : fiche Maps pour apparaître à Ouaga 2000, Gounghin ou Patte d'Oie.",
    "Google Search Console : suivi des requêtes burkinabè.",
    "Google Merchant Center : produits visibles dans Google, selon l'éligibilité.",
  ],
  why: [
    ["Une capitale jeune et connectée", "La clientèle étudiante et professionnelle cherche tout en ligne."],
    ["Une vie culturelle riche", "Festivals et événements créent des pics de recherches."],
    ["Peu de fiches complètes", "Un profil soigné prend vite l'avantage."],
  ],
  figures: [["Capitale", "du Burkina Faso"], ["FESPACO", "événement culturel majeur"], ["Deux-roues", "mobilité locale"]],
  dTitle: "Quartiers de Ouagadougou desservis", districts: ["Ouaga 2000", "Gounghin", "Patte d'Oie", "Zogona", "Dapoya", "Pissy", "Tampouy", "Cissin"],
  dText: "J'accompagne les entreprises de Ouagadougou, entièrement à distance.",
  cs: { t: "Exemple : un hôtel proche de Ouaga 2000", c: "Un hôtel qui dépend de quelques entreprises clientes.", a: ["Fiche Maps avec photos et services", "Pages séminaires et séjours", "Réservation par WhatsApp", "Gestion des avis"], g: "Objectif visé : apparaître sur « hôtel Ouagadougou »." },
  faq: [
    ["Pouvez-vous travailler pour le Burkina depuis Abidjan ?", "Oui, entièrement à distance."],
    ["Mon entreprise est une ONG, le SEO m'aide-t-il ?", "Oui, pour la visibilité et la collecte de contacts."],
    ["Quels moyens de paiement ?", MOB],
    ["Faites-vous des sites bilingues ?", "Oui, français et anglais."],
    ["Quel délai pour des résultats ?", "2 à 4 mois pour Maps."],
  ],
  nearby: ["burkina-faso", "bamako", "niamey"],
});

export const lome = mk({
  slug: "lome", name: "Lomé", inName: "à Lomé", kind: "capitale", country: ["togo", "Togo", "fr-TG"],
  intro: [
    "Lomé, capitale du Togo, est une ville côtière, port en eau profonde et grand carrefour commercial de la sous-région. Entre le Grand Marché, le quartier administratif et les plages d'Agbodrafo, la capitale conjugue commerce, logistique et services.",
    F("de Lomé, de Tokoin à Adidogomé"),
    END,
  ],
  economy: "Le port autonome de Lomé, les zones franches, le commerce de transit vers le Burkina, le Niger et le Mali, les banques (nombreux sièges régionaux) et le négoce de tissus font de la ville un pôle important. L'hôtellerie et la restauration se développent le long de la côte.",
  search: "On cherche « hôtel Lomé », « transitaire Lomé », « agence immobilière Lomé », « restaurant Lomé plage ». Les professionnels du transit cherchent aussi en ligne des partenaires, en français et parfois en anglais.",
  sectors: [
    ["Port et transit", "Transitaires, armateurs et logisticiens."],
    ["Banque et services financiers", "Cabinets, courtiers et fintech."],
    ["Commerce et textile", "Grossistes, boutiques, Nana Benz."],
    ["Hôtellerie et restauration", "Hôtels, restaurants et événementiel."],
    ["Immobilier et construction", "Agences et promoteurs."],
  ],
  services: [
    "Référencement Google : visibilité sur « métier + Lomé » et sur les requêtes logistiques.",
    "Création de site web : site clair, bilingue si besoin, avec Flooz, T-Money et WhatsApp.",
    "Développement de logiciels : transit, stocks et facturation.",
    "Google Business Profile : fiche Maps pour apparaître à Tokoin, Bè ou Adidogomé.",
    "Google Search Console : suivi des requêtes togolaises.",
    "Google Merchant Center : produits visibles dans Google, selon l'éligibilité.",
  ],
  why: [
    ["Un port de transit régional", "Les clients des pays voisins cherchent des prestataires à Lomé."],
    ["Une place bancaire", "Les services financiers recherchent crédibilité et visibilité."],
    ["Une ville côtière", "L'hôtellerie et les loisirs dépendent de la réputation en ligne."],
  ],
  figures: [["Port", "en eau profonde"], ["Transit", "Burkina, Niger, Mali"], ["T-Money, Flooz", "paiement mobile"]],
  dTitle: "Quartiers de Lomé desservis", districts: ["Tokoin", "Bè", "Adidogomé", "Agoè", "Nyékonakpoè", "Hédzranawoé", "Kodjoviakopé", "Djidjolé"],
  dText: "J'accompagne les entreprises de Lomé, entièrement à distance.",
  cs: { t: "Exemple : un transitaire du port", c: "Un transitaire qui travaille par relations, sans présence en ligne.", a: ["Site avec services d'import, export et transit", "Fiche Maps vérifiée", "Pages par destination (Niger, Burkina, Mali)", "Formulaire de devis"], g: "Objectif visé : apparaître sur « transitaire Lomé » et sur les trajets vers le Sahel." },
  faq: [
    ["Pouvez-vous cibler les clients du Burkina ou du Niger ?", "Oui, avec des pages dédiées et les bonnes balises."],
    ["Mon activité est le transit : le SEO convient-il ?", "Oui, car les clients comparent avant de demander un devis."],
    ["Quels paiements ?", "T-Money, Flooz, Orange Money ou virement."],
    ["Faites-vous des sites en anglais ?", "Oui."],
    ["Quel délai ?", "3 à 6 mois pour des requêtes B2B."],
  ],
  nearby: ["togo", "accra", "cotonou"],
});

export const cotonou = mk({
  slug: "cotonou", name: "Cotonou", inName: "à Cotonou", kind: "capitale", country: ["benin", "Bénin", "fr-BJ"],
  intro: [
    "Cotonou, capitale économique du Bénin, est un grand port, un nœud commercial vers le Nigeria et un centre de services. Ses marchés comme Dantokpa, ses banques et ses hôtels de bord de mer en font la ville la plus active du pays.",
    F("de Cotonou, d'Akpakpa à Fidjrossè"),
    END,
  ],
  economy: "Le port, le commerce de réexportation vers le Nigeria, les banques, les télécommunications, le tourisme d'affaires et la restauration structurent l'économie. Le marché Dantokpa est l'un des plus grands d'Afrique de l'Ouest.",
  search: "On cherche « hôtel Cotonou », « restaurant Haie Vive », « transitaire Cotonou », « agence immobilière Fidjrossè ». Les clients du Nigeria utilisent aussi Google en anglais pour trouver des fournisseurs.",
  sectors: [
    ["Commerce et réexportation", "Grossistes et importateurs vers le Nigeria."],
    ["Port et logistique", "Transitaires et entrepôts."],
    ["Hôtellerie et restauration", "Hôtels et restaurants de la Haie Vive et de Fidjrossè."],
    ["Banque et services", "Cabinets, fintech, conseil."],
    ["Immobilier", "Agences et promoteurs."],
  ],
  services: [
    "Référencement Google : visibilité sur « métier + Cotonou » et sur les requêtes du négoce.",
    "Création de site web : site bilingue français/anglais avec MTN MoMo et Moov Money.",
    "Développement de logiciels : stocks, ventes et facturation.",
    "Google Business Profile : fiche Maps pour apparaître à Haie Vive, Akpakpa ou Fidjrossè.",
    "Google Search Console : suivi des requêtes béninoises et nigérianes.",
    "Google Merchant Center : produits visibles dans Google, selon l'éligibilité.",
  ],
  why: [
    ["Un grand marché de négoce", "Les acheteurs comparent fournisseurs en ligne avant de se déplacer."],
    ["Un voisin nigérian immense", "Un contenu bilingue ouvre un public supplémentaire."],
    ["Un tourisme d'affaires", "Hôtels et restaurants vivent de leur réputation en ligne."],
  ],
  figures: [["Dantokpa", "marché régional"], ["Port", "porte d'entrée du Bénin"], ["Nigeria", "voisin commercial"]],
  dTitle: "Quartiers de Cotonou desservis", districts: ["Haie Vive", "Akpakpa", "Fidjrossè", "Cadjèhoun", "Gbégamey", "Ganhi", "Zongo", "Agla"],
  dText: "J'accompagne les entreprises de Cotonou, entièrement à distance.",
  cs: { t: "Exemple : un grossiste du marché Dantokpa", c: "Un grossiste connu des habitués mais inconnu des acheteurs étrangers.", a: ["Catalogue en ligne bilingue", "Fiche Maps vérifiée", "Commande par WhatsApp", "Pages pour les clients nigérians"], g: "Objectif visé : apparaître sur « grossiste Cotonou » et en anglais pour le Nigeria." },
  faq: [
    ["Pouvez-vous cibler le Nigeria ?", "Oui, avec un site bilingue et des pages dédiées."],
    ["Mon commerce est au marché Dantokpa : le SEO m'aide-t-il ?", "Oui, les acheteurs cherchent en ligne avant de venir."],
    ["Quels paiements ?", "MTN MoMo, Moov Money ou virement."],
    ["Travaillez-vous à distance ?", "Oui."],
    ["Quel délai ?", "2 à 4 mois pour Maps."],
  ],
  nearby: ["benin", "lome", "lagos"],
});

export const niamey = mk({
  slug: "niamey", name: "Niamey", inName: "à Niamey", kind: "capitale", country: ["niger", "Niger", "fr-NE"],
  intro: [
    "Niamey, capitale du Niger, s'étend sur les rives du fleuve Niger et réunit l'administration, les organisations internationales, les marchés et les grandes entreprises du pays. La demande de services fiables y est forte, avec une clientèle de plus en plus connectée.",
    F("de Niamey, du Plateau à Gamkallé"),
    END,
  ],
  economy: "Commerce, administration, ONG, banques, télécommunications, construction et transport font vivre la capitale. L'élevage, l'agriculture et les mines (uranium, pétrole) alimentent des filières associées. Le Grand Marché et la zone du Plateau concentrent les échanges.",
  search: "On cherche « hôtel Niamey », « agence immobilière Niamey », « restaurant Niamey », « clinique Niamey ». Les ONG et entreprises étrangères cherchent aussi des prestataires locaux, en français et en anglais.",
  sectors: [
    ["ONG et organisations", "Prestataires, hébergement et logistique."],
    ["Commerce et import", "Grossistes et détaillants."],
    ["Immobilier et construction", "Agences et promoteurs."],
    ["Hôtellerie et restauration", "Hôtels et restaurants du Plateau et de Gamkallé."],
    ["Santé et éducation", "Cliniques, écoles et universités privées."],
  ],
  services: [
    "Référencement Google : visibilité sur « métier + Niamey » en français et en anglais.",
    "Création de site web : site léger, bilingue, avec Orange Money et Airtel Money.",
    "Développement de logiciels : stocks, projets et facturation.",
    "Google Business Profile : fiche Maps pour apparaître au Plateau, à Gamkallé ou à Yantala.",
    "Google Search Console : suivi des requêtes nigériennes.",
    "Google Merchant Center : produits visibles dans Google, selon l'éligibilité.",
  ],
  why: [
    ["Une capitale d'organisations", "ONG et entreprises recherchent des prestataires locaux en ligne."],
    ["Un marché peu saturé", "Peu de fiches complètes : l'avantage est rapide."],
    ["Une jeunesse connectée", "Les recherches mobiles progressent chaque année."],
  ],
  figures: [["Capitale", "du Niger"], ["Fleuve Niger", "traverse la ville"], ["ONG", "demande de prestataires"]],
  dTitle: "Quartiers de Niamey desservis", districts: ["Plateau", "Gamkallé", "Yantala", "Lazaret", "Koira Kano", "Recasement", "Francophonie", "Nouveau Marché"],
  dText: "J'accompagne les entreprises de Niamey, entièrement à distance.",
  cs: { t: "Exemple : une résidence hôtelière", c: "Une résidence qui accueille surtout des clients d'ONG par recommandation.", a: ["Fiche Maps en français et en anglais", "Pages tarifs et services", "Réservation par WhatsApp", "Gestion des avis"], g: "Objectif visé : apparaître sur « hôtel Niamey » et « guesthouse Niamey »." },
  faq: [
    ["Faites-vous des sites en anglais ?", "Oui, utile pour les ONG et partenaires étrangers."],
    ["Pouvez-vous travailler à distance pour le Niger ?", "Oui."],
    ["Quels paiements ?", "Orange Money, Airtel Money ou virement."],
    ["Quel délai ?", "2 à 4 mois pour Maps."],
    ["Mon réseau est irrégulier, est-ce un souci ?", "Je privilégie des sites légers."],
  ],
  nearby: ["niger", "ouagadougou", "cotonou"],
});

export const conakry = mk({
  slug: "conakry", name: "Conakry", inName: "à Conakry", kind: "capitale", country: ["guinee", "Guinée", "fr-GN"],
  intro: [
    "Conakry, capitale de la Guinée, est située sur la presqu'île de Kaloum, avec un grand port, des marchés très actifs et une scène entrepreneuriale en croissance. La ville s'étend sur cinq communes avec une population jeune très connectée.",
    F("de Conakry, de Kaloum à Ratoma"),
    END,
  ],
  economy: "Port, mines (bauxite, fer, or), commerce, banques, télécommunications et construction font vivre l'économie. Le marché de Madina et les zones commerciales de Kaloum concentrent l'activité. L'hôtellerie et la restauration s'adaptent aux visiteurs d'affaires.",
  search: "On cherche « hôtel Conakry », « agence immobilière Kaloum », « restaurant Kipé », « clinique Conakry ». Les entreprises minières et leurs sous-traitants cherchent aussi des prestataires locaux.",
  sectors: [
    ["Mines et sous-traitance", "Fournisseurs, logistique et hébergement."],
    ["Port et commerce", "Transitaires, grossistes et détaillants."],
    ["Hôtellerie et restauration", "Hôtels, restaurants et événementiel."],
    ["Immobilier", "Agences, promoteurs et BTP."],
    ["Santé et éducation", "Cliniques, écoles et universités privées."],
  ],
  services: [
    "Référencement Google : visibilité sur « métier + Conakry » et sur les quartiers.",
    "Création de site web : site léger avec Orange Money et WhatsApp.",
    "Développement de logiciels : stocks, logistique et facturation.",
    "Google Business Profile : fiche Maps pour apparaître à Kaloum, Ratoma ou Kipé.",
    "Google Search Console : suivi des requêtes guinéennes.",
    "Google Merchant Center : produits visibles dans Google, selon l'éligibilité.",
  ],
  why: [
    ["Un pôle minier", "Les entreprises du secteur cherchent des prestataires locaux fiables."],
    ["Une ville dense", "Cinq communes et une clientèle jeune très mobile."],
    ["Peu de concurrence en ligne", "Un profil soigné se démarque vite."],
  ],
  figures: [["Kaloum", "centre d'affaires"], ["Bauxite", "ressource majeure"], ["Cinq communes", "ville dense"]],
  dTitle: "Quartiers de Conakry desservis", districts: ["Kaloum", "Kipé", "Ratoma", "Matam", "Dixinn", "Lambanyi", "Nongo", "Taouyah"],
  dText: "J'accompagne les entreprises de Conakry, entièrement à distance.",
  cs: { t: "Exemple : un fournisseur de la filière minière", c: "Un prestataire connu par réseau mais invisible pour de nouvelles entreprises.", a: ["Site avec offres et références", "Fiche Maps vérifiée", "Pages par service", "Formulaire de devis"], g: "Objectif visé : apparaître sur « prestataire mines Guinée » et « fournisseur Conakry »." },
  faq: [
    ["Pouvez-vous accompagner une entreprise guinéenne à distance ?", "Oui, entièrement."],
    ["Mon activité est minière : le SEO m'aide-t-il ?", "Oui, car les acheteurs cherchent des fournisseurs en ligne."],
    ["Quels paiements ?", "Orange Money, MTN MoMo ou virement."],
    ["Quel délai ?", "2 à 4 mois pour Maps."],
    ["Faites-vous des sites en anglais ?", "Oui."],
  ],
  nearby: ["guinee", "freetown", "bamako"],
});

export const accra = mk({
  slug: "accra", name: "Accra", inName: "à Accra", kind: "capitale", country: ["ghana", "Ghana", "fr-GH"],
  intro: [
    "Accra, capitale du Ghana, est l'une des métropoles les plus dynamiques d'Afrique de l'Ouest : pôle financier, technologique, touristique et culturel. Sa communauté d'entrepreneurs, d'étudiants et d'expatriés est très connectée et très exigeante.",
    F("d'Accra, d'Osu à East Legon, y compris celles qui visent une clientèle francophone"),
    END,
  ],
  economy: "Services financiers, télécommunications, pétrole et gaz, commerce, immobilier, tourisme et start-up tech animent la ville. Les zones d'Osu, de Cantonments, d'East Legon et de Airport City concentrent les bureaux, hôtels et restaurants.",
  search: "Les recherches se font surtout en anglais : « restaurant Osu », « hotel East Legon », « real estate Accra ». Mon contenu en français vise les entreprises qui cherchent une clientèle francophone (CEDEAO, voyageurs) ou veulent exporter vers l'espace francophone.",
  sectors: [
    ["Import-export francophone", "Entreprises qui vendent vers la Côte d'Ivoire, le Togo et le Burkina."],
    ["Tourisme et hôtellerie", "Hôtels et circuits pour voyageurs francophones."],
    ["Immobilier", "Agences pour acheteurs étrangers et diaspora."],
    ["Technologie et services", "Start-up et prestataires B2B."],
    ["Restauration et loisirs", "Restaurants et événementiel."],
  ],
  services: [
    "Référencement Google : visibilité sur « métier + Accra » et sur les requêtes francophones.",
    "Création de site web : site bilingue anglais/français avec MoMo et WhatsApp.",
    "Développement de logiciels : stocks, réservations et facturation.",
    "Google Business Profile : fiche Maps pour apparaître à Osu, East Legon ou Airport City.",
    "Google Search Console : suivi des requêtes en anglais et en français.",
    "Google Merchant Center : produits visibles dans Google, selon l'éligibilité.",
  ],
  why: [
    ["Un grand marché anglophone", "Un contenu bilingue permet de toucher à la fois le Ghana et la zone francophone."],
    ["Un hub régional", "Les entreprises cherchent des partenaires dans toute la CEDEAO."],
    ["Une concurrence élevée", "Seule une présence soignée permet de se démarquer."],
  ],
  figures: [["Capitale", "du Ghana"], ["Anglais + français", "contenu bilingue utile"], ["MoMo", "paiement mobile très répandu"]],
  dTitle: "Quartiers d'Accra desservis", districts: ["Osu", "East Legon", "Cantonments", "Airport City", "Labone", "Adabraka", "Dzorwulu", "Tema"],
  dText: "J'accompagne les entreprises d'Accra, entièrement à distance.",
  cs: { t: "Exemple : une entreprise d'import-export vers l'Afrique francophone", c: "Une société d'Accra qui cherche des clients à Abidjan et à Lomé.", a: ["Site bilingue anglais/français", "Pages par pays cible", "Fiche Maps vérifiée", "Contact par WhatsApp"], g: "Objectif visé : apparaître sur « fournisseur Ghana Côte d'Ivoire » en français." },
  faq: [
    ["Mon site est en anglais : pouvez-vous l'adapter ?", "Oui, une version française avec balises hreflang."],
    ["Pouvez-vous cibler la clientèle ivoirienne ?", "Oui, avec des pages dédiées."],
    ["Quels paiements ?", "MTN MoMo, Vodafone Cash ou virement."],
    ["Quel délai ?", "3 à 6 mois pour des requêtes concurrentielles."],
    ["Travaillez-vous à distance ?", "Oui."],
  ],
  nearby: ["ghana", "lome", "abidjan"],
});
