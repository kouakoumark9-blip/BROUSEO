export type Card = { title: string; text: string; img?: { src: string; alt: string } };
export type ServicePage = {
  slug: string; metaTitle: string; metaDesc: string; tag: string; h1: string; intro: string; cta: string;
  features: Card[]; benefits: Card[];
  result: { quote: string; author: string; stat: string };
  insights: { title: string; text: string; stats: { v: string; l: string }[] };
  steps: Card[]; faq: { q: string; a: string }[];
};

export const SERVICE_PAGES: Record<string, ServicePage> = {
  "referencement-google-seo": {
    slug: "referencement-google-seo", metaTitle: "Référencement Google (SEO) à Abidjan : audit et contenus", metaDesc: "Consultant SEO freelance à Abidjan : audit, optimisation du site, contenus et SEO local pour apparaître en première page de Google en Côte d'Ivoire.",
    tag: "Référencement Google (SEO)", h1: "Passez en première page de Google, durablement",
    intro: "Quand vos clients cherchent « agence », « boutique » ou « clinique » à Abidjan, soyez le premier nom qu'ils voient. J'optimise votre site pour Google, sur mobile, même avec une connexion lente.", cta: "Demander un devis SEO",
    features: [
      { title: "Choisissez les bons mots-clés", text: "J'identifie les recherches réelles de vos clients en français et en langues locales, ville par ville." },
      { title: "Un site rapide et propre", text: "Core Web Vitals, structure technique et pages légères pour les réseaux 3G et 4G." },
      { title: "Du contenu qui attire", text: "Pages et articles rédigés pour votre marché, avec des exemples et des chiffres locaux." },
      { title: "Des liens de qualité", text: "Annuaires, médias et partenaires ivoiriens pour renforcer la confiance de Google." },
    ],
    benefits: [
      { title: "Soyez trouvé quand on vous cherche", text: "Positionnez-vous sur les requêtes à forte intention d'achat dans votre ville." },
      { title: "Un trafic qui ne s'arrête pas", text: "Contrairement à la publicité, un bon classement continue de travailler pour vous." },
      { title: "Des résultats mesurables", text: "Rapport mensuel : positions, visites, appels et demandes de devis générés." },
    ],
    result: { quote: "En six mois, notre site est passé de la page 4 au top 3 sur « agence immobilière Abidjan ». Les demandes ont triplé.", author: "Scénario illustratif · Directeur d'une agence immobilière, Cocody", stat: "+210 % de trafic" },
    insights: { title: "Comprenez comment vos clients vous trouvent", text: "Je suis les requêtes, les pages d'entrée et les conversions pour orienter chaque action.", stats: [{ v: "3 à 6 mois", l: "délai indicatif pour atteindre le top 10 local" }, { v: "1 audit", l: "pour démarrer sur de bonnes bases" }] },
    steps: [{ title: "Auditer", text: "Analyse technique, contenu et concurrence." }, { title: "Optimiser", text: "Corrections, contenus et liens priorisés." }, { title: "Progresser", text: "Suivi mensuel et ajustements continus." }],
    faq: [
      { q: "Combien de temps pour voir des résultats ?", a: "Les premiers gains apparaissent en 6 à 12 semaines. Le top 10 sur des requêtes locales demande en général 3 à 6 mois." },
      { q: "Garantissez-vous la première place ?", a: "Personne ne peut la garantir honnêtement. Je garantis une méthode transparente et un suivi chiffré." },
      { q: "Le SEO est-il adapté à une petite entreprise ?", a: "Oui, le SEO local est souvent le meilleur investissement pour une PME à Abidjan ou en région." },
      { q: "Quel budget prévoir ?", a: "Mes formules démarrent à un tarif mensuel accessible. Demandez un devis adapté à votre secteur." },
    ],
  },
  "creation-site-web": {
    slug: "creation-site-web", metaTitle: "Création de site web à Abidjan : rapide, mobile et SEO", metaDesc: "Création de site web rapide sur mobile et optimisé SEO à Abidjan : vitrine ou boutique en ligne avec Mobile Money et WhatsApp, prêt pour Google.",
    tag: "Création de sites web", h1: "Un site web rapide, beau et pensé pour Google",
    intro: "Votre site est votre meilleur commercial, ouvert 24 h sur 24. Je le conçois mobile first, léger et prêt pour le référencement dès le premier jour.", cta: "Demander un devis de site web",
    features: [
      { title: "Conçu pour le mobile", text: "La majorité de vos visiteurs viennent d'un téléphone : le design commence par là." },
      { title: "Chargement ultra rapide", text: "Images optimisées et code léger, même avec une connexion lente." },
      { title: "Prêt pour le SEO", text: "Structure, balises et données structurées intégrées dès la conception." },
      { title: "Paiement Mobile Money", text: "Orange Money, MTN MoMo et Wave intégrables sur votre boutique." },
    ],
    benefits: [
      { title: "Inspirez confiance dès la première visite", text: "Un design professionnel qui rassure et donne envie de vous contacter." },
      { title: "Faites passer le visiteur à l'action", text: "Boutons WhatsApp, formulaires de devis et appels à l'action bien placés." },
      { title: "Gérez-le sans développeur", text: "Un espace simple pour modifier textes, photos et articles." },
    ],
    result: { quote: "Notre nouveau site se charge en moins de deux secondes et nous recevons des demandes chaque jour via WhatsApp.", author: "Scénario illustratif · Gérante d'une boutique de mode, Marcory", stat: "< 2 s de chargement" },
    insights: { title: "Suivez ce qui fonctionne sur votre site", text: "Google Analytics 4 et Search Console configurés pour mesurer visites et demandes.", stats: [{ v: "90+", l: "score Lighthouse visé" }, { v: "Mobile first", l: "pensé pour les téléphones" }] },
    steps: [{ title: "Cadrer", text: "Objectifs, pages et maquette validés ensemble." }, { title: "Développer", text: "Création, contenus et optimisation SEO." }, { title: "Lancer", text: "Mise en ligne, formation et suivi." }],
    faq: [
      { q: "Combien de temps pour créer un site ?", a: "Un site vitrine est livré en 2 à 4 semaines, une boutique en ligne en 4 à 8 semaines." },
      { q: "Le site m'appartient-il ?", a: "Oui. Vous restez propriétaire du nom de domaine, des contenus et du code livré." },
      { q: "Est-il visible sur mobile ?", a: "Oui, tous mes sites sont conçus mobile first et testés sur des appareils d'entrée de gamme." },
      { q: "Puis-je vendre en ligne ?", a: "Oui, avec paiement Mobile Money, carte bancaire et gestion des livraisons." },
    ],
  },
  "developpement-logiciel": {
    slug: "developpement-logiciel", metaTitle: "Développement de logiciel sur mesure à Abidjan", metaDesc: "Développement de logiciels et d'applications web sur mesure à Abidjan : gestion, facturation, stocks, commandes et automatisation.",
    tag: "Développement de logiciels", h1: "Des logiciels sur mesure qui font gagner du temps",
    intro: "Facturation, stocks, rendez-vous, suivi de livraisons : j'automatise les tâches répétitives de votre entreprise avec des outils adaptés à la réalité du terrain africain.", cta: "Parler de mon projet logiciel",
    features: [
      { title: "Gestion et facturation", text: "Devis, factures et encaissements Mobile Money centralisés." },
      { title: "Stocks et ventes", text: "Suivez produits, fournisseurs et points de vente en temps réel." },
      { title: "Fonctionne hors ligne", text: "Des applications qui continuent de marcher quand la connexion coupe." },
      { title: "Connecté à vos outils", text: "WhatsApp, e-mail, comptabilité et paiement intégrés." },
    ],
    benefits: [
      { title: "Moins d'erreurs, plus de temps", text: "Automatisez saisies et relances pour vous concentrer sur la vente." },
      { title: "Un outil qui vous ressemble", text: "Pas de fonctions inutiles : seulement ce dont votre équipe a besoin." },
      { title: "Évolutif", text: "Commencez petit, ajoutez des modules quand votre activité grandit." },
    ],
    result: { quote: "Notre application de suivi de livraisons a réduit les retards de moitié et simplifié la vie de nos livreurs.", author: "Scénario illustratif · Responsable logistique, Yopougon", stat: "-50 % de retards" },
    insights: { title: "Pilotez avec des chiffres fiables", text: "Tableaux de bord clairs pour suivre ventes, stocks et performances par équipe.", stats: [{ v: "4 à 12 sem.", l: "pour un premier module" }, { v: "100 %", l: "code vous appartenant" }] },
    steps: [{ title: "Comprendre", text: "Atelier sur vos processus et priorités." }, { title: "Construire", text: "Livraisons par étapes, testées avec vos équipes." }, { title: "Accompagner", text: "Formation, maintenance et évolutions." }],
    faq: [
      { q: "Quels types de logiciels développez-vous ?", a: "Applications web et mobiles de gestion, facturation, stocks, réservations, portails clients et automatisations." },
      { q: "Combien coûte un logiciel sur mesure ?", a: "Cela dépend du périmètre. Je propose un devis fixe après un atelier de cadrage." },
      { q: "Qui est propriétaire du code ?", a: "Vous. Le code source est livré à la fin du projet." },
      { q: "Assurez-vous la maintenance ?", a: "Oui, avec un forfait mensuel de support et d'évolutions." },
    ],
  },
  "google-business-profile": {
    slug: "google-business-profile", metaTitle: "Fiche Google Maps à Abidjan : création et SEO local", metaDesc: "Création et optimisation de votre fiche Google Business Profile à Abidjan : apparaissez sur Google Maps, recevez plus d'appels, d'itinéraires et d'avis.",
    tag: "Google Business Profile", h1: "Apparaissez sur Google Maps et attirez les clients proches de vous",
    intro: "Votre fiche d'établissement Google est souvent la première image de votre entreprise. Je la crée, la vérifie et l'optimise pour que les clients vous trouvent, vous appellent et viennent vous voir.", cta: "Optimiser ma fiche Google",
    features: [
      { title: "Création et validation", text: "Je crée votre fiche et gère la vérification par Google." },
      { title: "Photos et informations", text: "Horaires, services, catégories et photos soignés pour inspirer confiance." },
      { title: "Avis clients", text: "Une méthode simple pour collecter des avis et y répondre." },
      { title: "Publications régulières", text: "Offres, actualités et événements pour rester visible." },
    ],
    benefits: [
      { title: "Soyez dans le Local Pack", text: "Les 3 résultats Maps affichés en haut de Google pour les recherches locales." },
      { title: "Plus d'appels et d'itinéraires", text: "Un bouton pour appeler, écrire sur WhatsApp ou venir vous voir." },
      { title: "Une réputation solide", text: "Des avis positifs qui rassurent les nouveaux clients." },
    ],
    result: { quote: "Depuis l'optimisation de notre fiche, nous recevons une dizaine d'appels de plus par semaine.", author: "Scénario illustratif · Gérant d'un restaurant, Plateau", stat: "+10 appels / semaine" },
    insights: { title: "Voyez comment les clients vous trouvent", text: "Statistiques de vues, d'appels et de recherches pour affiner votre stratégie locale.", stats: [{ v: "Maps", l: "premier réflexe pour trouver un commerce proche" }, { v: "Local", l: "Abidjan, Côte d'Ivoire et Afrique de l'Ouest" }] },
    steps: [{ title: "Créer", text: "Fiche créée ou récupérée et vérifiée." }, { title: "Personnaliser", text: "Informations, photos et services complétés." }, { title: "Se développer", text: "Avis, publications et suivi mensuel." }],
    faq: [
      { q: "Une fiche Google est-elle gratuite ?", a: "Oui, Google ne facture pas la fiche. Vous payez mon accompagnement pour la créer et l'optimiser." },
      { q: "Combien de temps pour la validation ?", a: "De quelques jours à deux semaines selon la méthode de vérification demandée par Google." },
      { q: "Peut-on avoir une fiche sans site web ?", a: "Oui, mais un site améliore nettement la visibilité. Je propose les deux." },
      { q: "Gérez-vous plusieurs établissements ?", a: "Oui, je gère les fiches de toutes vos agences et points de vente." },
    ],
  },
  "google-search-console": {
    slug: "google-search-console", metaTitle: "Google Search Console : installation et suivi SEO", metaDesc: "Installation de Google Search Console, envoi du sitemap, correction des erreurs d'indexation et suivi mensuel pour améliorer votre référencement Google.",
    tag: "Google Search Console", h1: "Pilotez votre référencement avec Google Search Console",
    intro: "Search Console est l'outil gratuit de Google qui montre comment votre site est vu. Je le configure, corrige les erreurs d'indexation et transforme les données en actions concrètes.", cta: "Configurer Search Console",
    features: [
      { title: "Installation et vérification", text: "Propriété du site validée et sitemap soumis correctement." },
      { title: "Indexation des pages", text: "Je détecte pourquoi certaines pages ne sont pas dans Google." },
      { title: "Corrections techniques", text: "Erreurs d'exploration, pages en double et problèmes mobiles." },
      { title: "Analyse des requêtes", text: "Quels mots-clés vous amènent des visites, et lesquels manquent." },
    ],
    benefits: [
      { title: "Voyez ce que Google voit", text: "Pages indexées, erreurs et performances en un seul tableau de bord." },
      { title: "Repérez les opportunités", text: "Pages bien placées mais peu cliquées : des gains rapides à saisir." },
      { title: "Évitez les mauvaises surprises", text: "Alertes en cas de chute de trafic ou de problème de sécurité." },
    ],
    result: { quote: "Search Console nous a révélé 40 pages non indexées. Après correction, notre trafic a progressé de moitié.", author: "Scénario illustratif · Responsable marketing d'une PME, Treichville", stat: "+50 % de trafic" },
    insights: { title: "Transformez les données en décisions", text: "Rapports mensuels clairs : positions, clics, pages à améliorer et priorités.", stats: [{ v: "16 mois", l: "d'historique de données disponibles" }, { v: "0 F", l: "coût de l'outil Google" }] },
    steps: [{ title: "Connecter", text: "Vérification du site et du sitemap." }, { title: "Analyser", text: "Audit d'indexation et de performance." }, { title: "Corriger", text: "Plan d'action et suivi des résultats." }],
    faq: [
      { q: "Search Console est-il payant ?", a: "Non, l'outil est gratuit. Je facture l'installation, l'analyse et l'accompagnement." },
      { q: "Quelle différence avec Google Analytics ?", a: "Search Console mesure la visibilité dans Google, Analytics mesure le comportement sur votre site." },
      { q: "Pourquoi mes pages ne sont-elles pas indexées ?", a: "Causes fréquentes : contenu faible, doublons, blocage technique. Un audit les identifie." },
      { q: "Faut-il un sitemap ?", a: "Oui, il aide Google à découvrir vos pages. Je le génère et le soumets." },
    ],
  },
  "google-merchant-center": {
    slug: "google-merchant-center", metaTitle: "Google Merchant Center : flux produits et Shopping", metaDesc: "Configuration de Google Merchant Center et du flux produits pour afficher votre boutique en ligne dans Google Shopping, selon l'éligibilité de votre pays.",
    tag: "Google Merchant Center", h1: "Affichez vos produits directement dans Google",
    intro: "Avec Google Merchant Center, vos produits apparaissent avec photo, prix et stock dans les résultats de recherche. Je configure votre compte et votre flux produits pour vendre davantage en ligne.", cta: "Connecter ma boutique à Google",
    features: [
      { title: "Compte et validation", text: "Merchant Center configuré, site vérifié et politiques respectées." },
      { title: "Flux produits propre", text: "Titres, images, prix et disponibilité optimisés pour chaque produit." },
      { title: "Fiches gratuites", text: "Apparaissez dans l'onglet Shopping sans payer de publicité." },
      { title: "Prêt pour Google Ads", text: "Flux compatible avec les campagnes Shopping quand vous le souhaitez." },
    ],
    benefits: [
      { title: "Montrez votre catalogue dans Google", text: "Les acheteurs voient votre catalogue avant même de visiter votre site." },
      { title: "Des clients plus qualifiés", text: "Ils voient prix et photo avant de cliquer : moins de curieux, plus d'acheteurs." },
      { title: "Un flux toujours à jour", text: "Stocks et prix synchronisés automatiquement avec votre boutique." },
    ],
    result: { quote: "Nos produits apparaissent maintenant dans Google Shopping. Les ventes en ligne ont augmenté dès le deuxième mois.", author: "Scénario illustratif · Fondatrice d'une boutique e-commerce, Abidjan", stat: "+35 % de ventes en ligne" },
    insights: { title: "Mesurez vos ventes venant de Google", text: "Suivi des clics, des produits les plus vus et des achats réalisés.", stats: [{ v: "2 à 4 sem.", l: "pour la mise en place complète" }, { v: "Mobile Money", l: "paiement intégré à la boutique" }] },
    steps: [{ title: "Configurer", text: "Compte Merchant Center et site vérifiés." }, { title: "Optimiser", text: "Flux produits enrichi et corrigé." }, { title: "Vendre", text: "Suivi des performances et ajustements." }],
    faq: [
      { q: "Merchant Center est-il gratuit ?", a: "Oui, l'outil et les fiches gratuites sont sans frais. La publicité Shopping est payante, mais facultative." },
      { q: "Quels pays sont pris en charge ?", a: "La couverture varie selon les pays. Je vérifie l'éligibilité de votre marché avant de commencer." },
      { q: "Faut-il une boutique en ligne ?", a: "Oui, avec des pages produits, prix et conditions de livraison clairs." },
      { q: "Pourquoi mes produits sont-ils refusés ?", a: "Données manquantes ou non conformes. Je diagnostique et corrige les refus." },
    ],
  },
  "google-ads": {
    slug: "google-ads", metaTitle: "Gestion Google Ads à Abidjan : campagnes Search", metaDesc: "Création et gestion de campagnes Google Ads à Abidjan : annonces Search et Maps, budget maîtrisé, suivi des appels, messages WhatsApp et demandes de devis.",
    tag: "Google Ads", h1: "Apparaissez en haut de Google dès que vos clients vous cherchent",
    intro: "Avec Google Ads, votre annonce s'affiche au moment précis où une personne cherche ce que vous proposez. Je crée, règle et suis vos campagnes pour que chaque franc dépensé serve à générer des appels, des messages et des demandes de devis.", cta: "Demander un devis Google Ads",
    features: [
      { title: "Campagnes sur les bonnes recherches", text: "Mots-clés à forte intention d'achat, ville et quartiers ciblés, mots exclus pour éviter les clics inutiles." },
      { title: "Annonces claires et pages adaptées", text: "Textes d'annonces précis et page d'arrivée rapide sur mobile, avec appel et WhatsApp visibles." },
      { title: "Budget maîtrisé", text: "Plafond quotidien, enchères suivies et ajustées chaque semaine selon les résultats réels." },
      { title: "Mesure des conversions", text: "Appels, clics WhatsApp et formulaires suivis avec Google Tag Manager et Google Analytics." },
    ],
    benefits: [
      { title: "Des résultats rapides", text: "Contrairement au référencement naturel, une campagne peut générer des visites dès sa mise en ligne." },
      { title: "Un ciblage local précis", text: "Vous choisissez la ville, les horaires et les recherches sur lesquelles vos annonces apparaissent." },
      { title: "Un coût que vous pilotez", text: "Vous fixez le budget, vous voyez ce qui est dépensé et ce que cela rapporte, et vous arrêtez quand vous voulez." },
    ],
    result: { quote: "Les annonces ciblent uniquement notre ville et les recherches de devis. Nous recevons des demandes plus qualifiées avec le même budget.", author: "Scénario illustratif · Dirigeant d'une entreprise de services, Abidjan", stat: "demandes plus qualifiées" },
    insights: { title: "Comprenez ce que rapporte chaque annonce", text: "Je suis les clics, les appels, les messages WhatsApp et les demandes de devis pour savoir quelles annonces valent leur coût.", stats: [{ v: "Budget", l: "plafonné et suivi chaque semaine" }, { v: "Local", l: "Abidjan, Côte d'Ivoire et Afrique de l'Ouest" }] },
    steps: [{ title: "Cadrer", text: "Objectif, budget, zone et offre à promouvoir." }, { title: "Lancer", text: "Campagne, annonces, mesure des conversions et page d'arrivée." }, { title: "Optimiser", text: "Mots-clés, enchères et annonces ajustés chaque semaine." }],
    faq: [
      { q: "Combien dois-je dépenser en publicité Google Ads ?", a: "Le budget dépend de votre secteur, de votre ville et de la concurrence. Je vous propose un montant de départ raisonnable, que nous ajustons selon les résultats. Mes honoraires de gestion sont distincts du budget publicitaire versé à Google." },
      { q: "Google Ads ou référencement naturel : que choisir ?", a: "Google Ads donne des résultats rapides mais s'arrête avec le budget. Le SEO est plus lent mais durable. Les deux se complètent : je vous conseille selon votre situation." },
      { q: "Peut-on payer Google Ads depuis la Côte d'Ivoire ?", a: "Cela dépend des moyens de paiement acceptés par Google pour votre compte, généralement carte bancaire. Je vous aide à configurer le paiement et la facturation." },
      { q: "Comment savoir si mes annonces fonctionnent ?", a: "Je mets en place le suivi des appels, des clics WhatsApp et des formulaires, puis je vous envoie un rapport clair avec le coût par demande." },
      { q: "Garantissez-vous des résultats ?", a: "Non : je m'engage sur la méthode, le suivi et la transparence, pas sur un nombre précis de clients." },
    ],
  },
};
