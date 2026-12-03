import { mk } from "./build";

const END = "Devis sur mesure, plan d'action clair et suivi mensuel par WhatsApp et visioconférence.";
const J = "Je suis Brou, consultant SEO freelance basé en Côte d'Ivoire. Je travaille entièrement à distance avec des entreprises";

export const mali = mk({
  slug: "mali", name: "Mali", inName: "au Mali", kind: "pays", country: ["mali", "Mali", "fr-ML"],
  intro: [
    "Le Mali est un vaste pays sahélien et un grand carrefour commercial de l'Afrique de l'Ouest, avec Bamako sur le fleuve Niger, Sikasso, Ségou, Mopti et Tombouctou. L'agriculture, l'élevage, l'or, le coton et l'artisanat y soutiennent une économie très dépendante du commerce régional.",
    `${J} maliennes. J'aide les commerçants, artisans, hôtels, ONG et prestataires à apparaître sur Google, à Bamako comme dans les villes de région.`,
    END,
  ],
  economy: "L'or, le coton, l'élevage, les céréales et le commerce transfrontalier forment la base de l'économie. Bamako concentre les services et le négoce, Sikasso est un pôle agricole et de transit vers la Côte d'Ivoire, Ségou et Mopti vivent du fleuve et de l'artisanat. Les transferts de la diaspora sont importants.",
  search: "Les internautes maliens cherchent surtout sur mobile, en français et parfois en bambara : « restaurant Bamako », « transport Sikasso Abidjan », « cabinet médical Bamako ». Orange Money est omniprésent, et WhatsApp est le canal de contact favori. La connexion variable impose des sites légers.",
  sectors: [
    ["Commerce et négoce", "Grossistes et importateurs de Bamako, Sikasso et Kayes."],
    ["Agriculture et élevage", "Coopératives, éleveurs et exportateurs de coton, mangues et céréales."],
    ["Mines et services associés", "Fournisseurs et prestataires de la filière aurifère."],
    ["Artisanat et tourisme", "Bogolan, bijoux, bronze, guides et hébergements."],
    ["ONG et services", "Consultants, logistique et événementiel."],
  ],
  services: [
    "Référencement Google : visibilité nationale et ville par ville, en français avec les expressions locales utiles.",
    "Création de site web : sites légers, rapides sur mobile, avec Orange Money et WhatsApp.",
    "Développement de logiciels : stocks, collecte et facturation adaptés aux entreprises maliennes.",
    "Google Business Profile : fiches Maps pour apparaître près de vos clients à Bamako, Sikasso ou Ségou.",
    "Google Search Console : suivi de vos requêtes et de l'indexation au Mali.",
    "Google Merchant Center : flux produits pour vos boutiques, selon l'éligibilité du marché.",
  ],
  why: [
    ["Un pays de commerçants", "Se faire trouver en ligne attire clients nationaux et partenaires de la sous-région."],
    ["Des villes de région peu couvertes", "Peu d'entreprises ont une fiche complète hors de Bamako."],
    ["Un mobile omniprésent", "Orange Money et WhatsApp permettent de convertir les visites en ventes."],
  ],
  figures: [["Bamako", "capitale économique"], ["Niger", "fleuve et commerce"], ["Orange Money", "paiement dominant"]],
  dTitle: "Villes du Mali desservies", districts: ["Bamako", "Sikasso", "Ségou", "Mopti", "Kayes", "Koutiala", "Tombouctou"],
  dText: "J'accompagne des entreprises dans tout le pays, à distance, avec visioconférence et WhatsApp.",
  cs: { t: "Exemple : un exportateur de mangues de Sikasso", c: "Un exportateur sans site pour les acheteurs étrangers.", a: ["Site avec fiches produits et certifications", "Fiche Maps vérifiée", "Pages par marché cible", "Formulaire d'offre"], g: "Objectif visé : apparaître sur « mangue Mali export » pour des acheteurs européens." },
  faq: [
    ["Pouvez-vous travailler pour le Mali depuis la Côte d'Ivoire ?", "Oui, tout se fait à distance."],
    ["Le SEO fonctionne-t-il hors de Bamako ?", "Oui, avec moins de concurrence en région."],
    ["Quels paiements ?", "Orange Money, Moov Money ou virement."],
    ["Mon réseau est irrégulier, est-ce un problème ?", "Je crée des sites légers."],
    ["Pouvez-vous cibler la Côte d'Ivoire depuis Bamako ?", "Oui, avec des pages dédiées."],
  ],
  nearby: ["senegal", "burkina-faso", "guinee"],
});

export const burkinaFaso = mk({
  slug: "burkina-faso", name: "Burkina Faso", inName: "au Burkina Faso", kind: "pays", country: ["burkina-faso", "Burkina Faso", "fr-BF"],
  intro: [
    "Le Burkina Faso, pays des hommes intègres, est un acteur important du Sahel : agriculture (coton, sésame, karité), élevage, or, artisanat et culture. Ouagadougou et Bobo-Dioulasso sont ses deux pôles, reliés à la Côte d'Ivoire par une axe routier et ferroviaire majeur.",
    `${J} burkinabè. J'aide les commerçants, artisans, hôtels, écoles et prestataires à apparaître sur Google, de Ouagadougou à Bobo-Dioulasso.`,
    END,
  ],
  economy: "Le coton, l'or, le sésame, le karité, l'élevage et le commerce de transit vers la Côte d'Ivoire, le Ghana et le Togo structurent l'économie. Ouagadougou est le centre administratif, universitaire et culturel (FESPACO, SIAO). Bobo-Dioulasso est le pôle agro-industriel et culturel de l'ouest.",
  search: "Les internautes burkinabè cherchent en français, sur mobile : « hôtel Ouagadougou », « clinique Bobo-Dioulasso », « acheteur sésame ». Orange Money et Moov Money sont très utilisés, avec un usage fort de WhatsApp et des deux-roues pour la livraison.",
  sectors: [
    ["Agriculture et agro-industrie", "Coton, sésame, karité : exportateurs et coopératives."],
    ["Mines et services", "Prestataires de la filière aurifère."],
    ["Artisanat et culture", "Cuir, bronze, textile et événements culturels."],
    ["Éducation et santé", "Écoles privées, universités, cliniques."],
    ["Commerce et transit", "Grossistes et transporteurs vers la Côte d'Ivoire."],
  ],
  services: [
    "Référencement Google : visibilité sur « métier + ville » à Ouagadougou, Bobo et en région.",
    "Création de site web : sites rapides avec Orange Money, Moov Money et WhatsApp.",
    "Développement de logiciels : gestion de stocks, d'inscriptions et de facturation.",
    "Google Business Profile : fiches Maps pour apparaître à Ouaga 2000, Gounghin ou Bobo.",
    "Google Search Console : suivi des requêtes au Burkina Faso.",
    "Google Merchant Center : produits visibles dans Google, selon l'éligibilité.",
  ],
  why: [
    ["Une jeunesse connectée", "Étudiants et jeunes actifs cherchent tout sur leur téléphone."],
    ["Une vie culturelle riche", "Festivals et salons créent des pics de recherches."],
    ["Un axe vers la Côte d'Ivoire", "Les échanges commerciaux appellent une présence en ligne des deux côtés."],
  ],
  figures: [["Ouagadougou", "capitale"], ["Bobo-Dioulasso", "pôle de l'ouest"], ["Coton", "filière majeure"]],
  dTitle: "Villes du Burkina Faso desservies", districts: ["Ouagadougou", "Bobo-Dioulasso", "Koudougou", "Banfora", "Ouahigouya", "Fada N'Gourma"],
  dText: "J'accompagne des entreprises dans tout le pays, à distance.",
  cs: { t: "Exemple : un atelier de cuir de Ouagadougou", c: "Un atelier à la clientèle locale, qui rêve d'exporter.", a: ["Boutique en ligne avec paiement mobile", "Fiche Maps vérifiée", "Pages en français et en anglais", "Photos soignées des produits"], g: "Objectif visé : apparaître sur « maroquinerie Burkina » et vendre à la diaspora." },
  faq: [
    ["Travaillez-vous avec des entreprises burkinabè ?", "Oui, entièrement à distance."],
    ["Le SEO convient-il aux artisans ?", "Oui, avec photos, boutique en ligne et avis."],
    ["Quels paiements ?", "Orange Money, Moov Money ou virement."],
    ["Pouvez-vous cibler la Côte d'Ivoire ?", "Oui, avec des pages dédiées."],
    ["Quel délai ?", "2 à 4 mois pour Maps."],
  ],
  nearby: ["mali", "niger", "togo"],
});

export const togo = mk({
  slug: "togo", name: "Togo", inName: "au Togo", kind: "pays", country: ["togo", "Togo", "fr-TG"],
  intro: [
    "Le Togo est un petit pays étroit entre le Ghana et le Bénin, mais un acteur logistique important grâce au port de Lomé, plus grand port en eau profonde de la côte. Il est aussi réputé pour ses banques, sa production agricole et un tourisme encore discret.",
    `${J} togolaises. J'aide les transitaires, commerçants, hôtels et prestataires à apparaître sur Google, de Lomé à Kara.`,
    END,
  ],
  economy: "Le port, les services financiers, le phosphate, le coton, le café et le cacao structurent l'économie. Lomé est un hub de transit vers le Sahel. Kara, Sokodé et Atakpamé animent le centre et le nord, avec un commerce agricole actif.",
  search: "On cherche « hôtel Lomé », « transitaire Togo », « école Kara », « agence immobilière Lomé » en français, parfois en anglais. T-Money et Flooz sont très utilisés, avec WhatsApp pour contacter.",
  sectors: [
    ["Port et transit", "Transitaires et logisticiens à Lomé."],
    ["Banque et services", "Cabinets, courtiers et fintech."],
    ["Agriculture", "Coton, café, cacao : coopératives et exportateurs."],
    ["Hôtellerie et tourisme", "Hôtels, lodges et circuits."],
    ["Commerce", "Marchés et boutiques."],
  ],
  services: [
    "Référencement Google : visibilité nationale et à Lomé, Kara et Sokodé.",
    "Création de site web : sites légers avec T-Money, Flooz et WhatsApp.",
    "Développement de logiciels : transit, stocks et facturation.",
    "Google Business Profile : fiches Maps pour apparaître près de vos clients.",
    "Google Search Console : suivi des requêtes togolaises.",
    "Google Merchant Center : produits visibles dans Google, selon l'éligibilité.",
  ],
  why: [
    ["Un hub logistique", "Les clients du Sahel cherchent des prestataires à Lomé."],
    ["Un marché compact", "Un petit pays où la visibilité devient rapidement nationale."],
    ["Peu de fiches complètes", "Un profil soigné devance vite les concurrents."],
  ],
  figures: [["Port de Lomé", "hub régional"], ["Banques", "sièges régionaux"], ["T-Money", "paiement mobile"]],
  dTitle: "Villes du Togo desservies", districts: ["Lomé", "Kara", "Sokodé", "Atakpamé", "Kpalimé", "Dapaong", "Tsévié"],
  dText: "J'accompagne des entreprises dans tout le pays, à distance.",
  cs: { t: "Exemple : un hôtel de Kpalimé", c: "Un hôtel de montagne peu visible en ligne.", a: ["Fiche Maps avec photos", "Site avec réservation", "Pages randonnées et cascades", "Collecte d'avis"], g: "Objectif visé : apparaître sur « hôtel Kpalimé »." },
  faq: [
    ["Pouvez-vous cibler le Burkina ou le Niger depuis Lomé ?", "Oui, avec des pages dédiées."],
    ["Quels paiements ?", "T-Money, Flooz ou virement."],
    ["Le SEO convient-il à un hôtel ?", "Oui."],
    ["Quel délai ?", "2 à 4 mois pour Maps."],
    ["Travaillez-vous à distance ?", "Oui."],
  ],
  nearby: ["benin", "ghana", "burkina-faso"],
});

export const benin = mk({
  slug: "benin", name: "Bénin", inName: "au Bénin", kind: "pays", country: ["benin", "Bénin", "fr-BJ"],
  intro: [
    "Le Bénin est un pays de culture, de commerce et de port : Cotonou, son marché Dantokpa, Porto-Novo la capitale, Ouidah, Abomey et Ganvié lacustre. La proximité du Nigeria en fait un acteur majeur de la réexportation.",
    `${J} béninoises. J'aide les commerçants, hôtels, transitaires et prestataires à apparaître sur Google, de Cotonou à Parakou.`,
    END,
  ],
  economy: "Port de Cotonou, négoce vers le Nigeria, coton, anacarde, ananas, tourisme culturel (Ouidah, Abomey, Pendjari) et services numériques structurent l'économie. Parakou est le grand centre du nord. Porto-Novo accueille les institutions.",
  search: "On cherche « hôtel Cotonou », « restaurant Haie Vive », « agence immobilière Calavi » en français, avec MTN MoMo et Moov Money pour les paiements. Les clients nigérians cherchent aussi en anglais.",
  sectors: [
    ["Commerce et réexportation", "Grossistes et importateurs."],
    ["Port et logistique", "Transitaires et entrepôts."],
    ["Tourisme culturel", "Guides, hôtels, Ouidah, Abomey, Pendjari."],
    ["Agriculture", "Coton, anacarde, ananas."],
    ["Services numériques", "Start-up et prestataires."],
  ],
  services: [
    "Référencement Google : visibilité nationale et à Cotonou, Parakou et Porto-Novo.",
    "Création de site web : sites bilingues français/anglais avec MoMo et WhatsApp.",
    "Développement de logiciels : stocks, réservations et facturation.",
    "Google Business Profile : fiches Maps pour apparaître près de vos clients.",
    "Google Search Console : suivi des requêtes béninoises.",
    "Google Merchant Center : produits visibles dans Google, selon l'éligibilité.",
  ],
  why: [
    ["Un voisin nigérian immense", "Un contenu bilingue ouvre un public énorme."],
    ["Un tourisme culturel en essor", "Les voyageurs préparent leurs circuits en ligne."],
    ["Un secteur numérique dynamique", "Cotonou accueille des start-up actives."],
  ],
  figures: [["Dantokpa", "grand marché régional"], ["Nigeria", "voisin commercial"], ["Pendjari", "parc naturel"]],
  dTitle: "Villes du Bénin desservies", districts: ["Cotonou", "Porto-Novo", "Parakou", "Abomey-Calavi", "Ouidah", "Abomey", "Bohicon"],
  dText: "J'accompagne des entreprises dans tout le pays, à distance.",
  cs: { t: "Exemple : un guide culturel de Ouidah", c: "Un guide connu des habitués mais invisible en ligne.", a: ["Fiche Maps avec photos", "Site bilingue avec circuits", "Pages sur la route des esclaves et le vodoun", "Réservation par WhatsApp"], g: "Objectif visé : apparaître sur « visite Ouidah » et « guide Ouidah »." },
  faq: [
    ["Pouvez-vous cibler le Nigeria ?", "Oui, avec un site bilingue."],
    ["Quels paiements ?", "MTN MoMo, Moov Money ou virement."],
    ["Le SEO convient-il aux guides ?", "Oui, les voyageurs cherchent en ligne."],
    ["Quel délai ?", "2 à 4 mois pour Maps."],
    ["Travaillez-vous à distance ?", "Oui."],
  ],
  nearby: ["togo", "nigeria", "niger"],
});

export const niger = mk({
  slug: "niger", name: "Niger", inName: "au Niger", kind: "pays", country: ["niger", "Niger", "fr-NE"],
  intro: [
    "Le Niger est un vaste pays sahélien, avec Niamey sur le fleuve, Zinder, Maradi et Agadez. Agriculture, élevage, uranium, pétrole et commerce transsaharien font vivre une population jeune de plus en plus connectée.",
    `${J} nigériennes. J'aide les commerçants, hôtels, ONG et prestataires à apparaître sur Google, de Niamey à Maradi.`,
    END,
  ],
  economy: "Élevage, agriculture, uranium, pétrole et commerce régional soutiennent l'économie. Maradi est un grand pôle commercial lié au nord du Nigeria, Zinder un centre historique, Agadez un carrefour touristique et du transit. Les ONG et organisations jouent un grand rôle à Niamey.",
  search: "On cherche « hôtel Niamey », « grossiste Maradi », « guide Agadez ». Les clients cherchent en français et en haoussa, beaucoup sur mobile, avec Orange Money, Airtel Money et WhatsApp.",
  sectors: [
    ["Commerce transfrontalier", "Grossistes de Maradi et Zinder vers le Nigeria."],
    ["ONG et services", "Prestataires de Niamey."],
    ["Tourisme saharien", "Agadez, guides et hébergements."],
    ["Agriculture et élevage", "Oignon, niébé et bétail."],
    ["Mines", "Fournisseurs de la filière extractive."],
  ],
  services: [
    "Référencement Google : visibilité nationale et à Niamey, Maradi et Zinder.",
    "Création de site web : sites légers avec Orange Money et WhatsApp.",
    "Développement de logiciels : stocks, collecte et facturation.",
    "Google Business Profile : fiches Maps pour apparaître près de vos clients.",
    "Google Search Console : suivi des requêtes nigériennes.",
    "Google Merchant Center : produits visibles dans Google, selon l'éligibilité.",
  ],
  why: [
    ["Un commerce transfrontalier intense", "Les acheteurs nigérians cherchent des fournisseurs en ligne."],
    ["Peu de concurrence en ligne", "Un profil soigné se démarque vite."],
    ["Un tourisme saharien de niche", "Les voyageurs préparent leurs circuits en détail."],
  ],
  figures: [["Niamey", "capitale"], ["Maradi", "pôle commercial"], ["Agadez", "porte du Sahara"]],
  dTitle: "Villes du Niger desservies", districts: ["Niamey", "Maradi", "Zinder", "Agadez", "Tahoua", "Dosso", "Tillabéri"],
  dText: "J'accompagne des entreprises dans tout le pays, à distance.",
  cs: { t: "Exemple : un grossiste de Maradi", c: "Un grossiste connu localement, peu visible pour les acheteurs étrangers.", a: ["Catalogue en ligne", "Fiche Maps vérifiée", "Pages en français et en haoussa", "Contact par WhatsApp"], g: "Objectif visé : apparaître sur « grossiste Maradi »." },
  faq: [
    ["Pouvez-vous gérer un site en haoussa ?", "Je travaille surtout en français ; certains mots clés peuvent être intégrés."],
    ["Quels paiements ?", "Orange Money, Airtel Money ou virement."],
    ["Travaillez-vous à distance ?", "Oui."],
    ["Quel délai ?", "2 à 4 mois pour Maps."],
    ["Le SEO convient-il au tourisme saharien ?", "Oui."],
  ],
  nearby: ["mali", "burkina-faso", "nigeria"],
});

export const guinee = mk({
  slug: "guinee", name: "Guinée", inName: "en Guinée", kind: "pays", country: ["guinee", "Guinée", "fr-GN"],
  intro: [
    "La Guinée est un pays aux ressources naturelles importantes, source de grands fleuves et riche en bauxite, fer et or. Conakry, Kankan, Labé et Nzérékoré structurent un territoire contrasté, avec une jeunesse dynamique.",
    `${J} guinéennes. J'aide les commerçants, hôtels, prestataires miniers et ONG à apparaître sur Google, de Conakry à Kankan.`,
    END,
  ],
  economy: "Bauxite, or, fer, agriculture, élevage et commerce structurent l'économie. Conakry concentre port, administrations et services. Kankan est un pôle commercial et universitaire, Labé le cœur du Fouta Djalon, Nzérékoré la capitale de la Guinée forestière.",
  search: "On cherche « hôtel Conakry », « agence immobilière Kaloum », « école Kankan » en français, parfois en soussou, malinké ou poular. Orange Money et MTN MoMo sont très courants, WhatsApp est le canal clé.",
  sectors: [
    ["Mines et sous-traitance", "Fournisseurs et logisticiens."],
    ["Commerce", "Grossistes et détaillants."],
    ["Tourisme et nature", "Fouta Djalon, cascades, circuits."],
    ["Agriculture", "Café, mangues, pommes de terre."],
    ["Éducation et santé", "Écoles, universités et cliniques."],
  ],
  services: [
    "Référencement Google : visibilité nationale et à Conakry, Kankan et Labé.",
    "Création de site web : sites légers avec Orange Money, MoMo et WhatsApp.",
    "Développement de logiciels : stocks, logistique et facturation.",
    "Google Business Profile : fiches Maps pour apparaître près de vos clients.",
    "Google Search Console : suivi des requêtes guinéennes.",
    "Google Merchant Center : produits visibles dans Google, selon l'éligibilité.",
  ],
  why: [
    ["Un pays minier", "Les entreprises cherchent des prestataires locaux fiables."],
    ["Un tourisme de nature", "Le Fouta Djalon attire des voyageurs qui préparent tout en ligne."],
    ["Un marché jeune", "Les recherches mobiles progressent vite."],
  ],
  figures: [["Conakry", "capitale"], ["Fouta Djalon", "région touristique"], ["Bauxite", "ressource majeure"]],
  dTitle: "Villes de Guinée desservies", districts: ["Conakry", "Kankan", "Labé", "Nzérékoré", "Kindia", "Boké", "Mamou"],
  dText: "J'accompagne des entreprises dans tout le pays, à distance.",
  cs: { t: "Exemple : un guide du Fouta Djalon", c: "Un guide sans présence en ligne.", a: ["Fiche Maps avec photos", "Site bilingue avec circuits", "Pages sur les cascades et villages", "Réservation par WhatsApp"], g: "Objectif visé : apparaître sur « randonnée Fouta Djalon » et « guide Labé »." },
  faq: [
    ["Travaillez-vous avec des entreprises guinéennes ?", "Oui, à distance."],
    ["Quels paiements ?", "Orange Money, MTN MoMo ou virement."],
    ["Le SEO convient-il aux mines ?", "Oui, pour les fournisseurs."],
    ["Quel délai ?", "2 à 4 mois pour Maps."],
    ["Faites-vous des sites en anglais ?", "Oui."],
  ],
  nearby: ["mali", "senegal", "sierra-leone"],
});
