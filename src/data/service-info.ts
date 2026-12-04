export type ServiceInfo = {
  livrables: string[];
  delai: string;
  pourQui: string[];
  prerequis: string[];
  tarif: string;
  nonInclus: string[];
};

/** Informations concrètes par service : ce que vous recevez, délais, prérequis, tarification. */
export const SERVICE_INFO: Record<string, ServiceInfo> = {
  "referencement-google-seo": {
    livrables: ["Audit technique et éditorial de votre site", "Mots-clés retenus par ville et par service", "Plan d'action classé par effet et par effort", "Corrections techniques et optimisation des pages", "Rédaction ou réécriture des pages clés", "Rapport mensuel : positions, clics, appels, demandes"],
    delai: "Audit sous 1 à 2 semaines. Premiers effets visibles en général après 6 à 12 semaines.",
    pourQui: ["PME avec un site existant ou en projet", "Commerces et services qui visent une ou plusieurs villes"],
    prerequis: ["Accès à l'administration du site", "Accès Search Console et Analytics s'ils existent", "Liste de vos services et zones d'intervention"],
    tarif: "Sur devis : audit seul ou suivi mensuel.",
    nonInclus: ["Garantie de position sur Google", "Budget publicitaire", "Photos et logo"],
  },
  "creation-site-web": {
    livrables: ["Maquette validée avant développement", "Site adapté au mobile : accueil, services, contact, mentions légales", "Optimisation SEO de base et plan du site", "Connexion à Search Console et Analytics", "Bouton WhatsApp et formulaire de devis", "Formation à la mise à jour du site"],
    delai: "Site vitrine : 2 à 4 semaines. Boutique en ligne : 4 à 8 semaines.",
    pourQui: ["Entreprises sans site ou avec un site dépassé", "Commerces qui veulent recevoir des demandes en ligne"],
    prerequis: ["Textes et photos, ou rédaction en option", "Nom de domaine (je peux le réserver pour vous)", "Validation rapide des étapes"],
    tarif: "Sur devis. Hébergement et nom de domaine : frais annuels distincts.",
    nonInclus: ["Rédaction et photos non fournies", "Suivi SEO mensuel (option)"],
  },
  "developpement-logiciel": {
    livrables: ["Cahier des charges simple et validé", "Maquette ou prototype avant développement", "Logiciel livré par étapes testables", "Documentation d'utilisation", "Formation de vos équipes", "Correction des anomalies après livraison"],
    delai: "Défini après cadrage, selon le périmètre. Une première version utilisable est livrée avant la version complète.",
    pourQui: ["Entreprises qui perdent du temps sur des tâches manuelles", "Besoins de suivi, de gestion ou d'automatisation spécifiques"],
    prerequis: ["Description du fonctionnement actuel", "Un interlocuteur disponible pour valider", "Exemples de données ou de documents utilisés"],
    tarif: "Sur devis, après un atelier de cadrage.",
    nonInclus: ["Hébergement et licences tierces", "Évolutions hors périmètre validé"],
  },
  "google-business-profile": {
    livrables: ["Création ou récupération de la fiche", "Aide à la vérification par Google", "Catégories, horaires, services, zone et description optimisés", "Sélection et mise en ligne des photos", "Modèles de réponse aux avis", "Suivi des appels, itinéraires et visites du site"],
    delai: "Fiche optimisée en 1 à 2 semaines, hors délai de vérification de Google.",
    pourQui: ["Commerces, restaurants, cliniques, salons, agences avec adresse", "Prestataires qui se déplacent dans une zone"],
    prerequis: ["Adresse réelle ou zone de service", "Horaires et photos", "Accès à la fiche si elle existe déjà"],
    tarif: "Sur devis : mise en place seule ou animation mensuelle.",
    nonInclus: ["Faux avis (interdits par Google)", "Publicité payante"],
  },
  "google-search-console": {
    livrables: ["Vérification du site et soumission du sitemap", "Audit d'indexation : pages vues ou non par Google", "Liste des erreurs à corriger, classées par priorité", "Rapport de performances : requêtes, pages, clics", "Alertes en cas de problème", "Compte rendu mensuel"],
    delai: "Configuration en 1 semaine, puis rapport mensuel.",
    pourQui: ["Sites déjà en ligne qui manquent de visites", "Entreprises qui veulent comprendre leurs positions"],
    prerequis: ["Accès au site ou au nom de domaine", "Adresse e-mail Google pour les droits d'accès"],
    tarif: "Sur devis. L'outil Google lui-même ne coûte rien.",
    nonInclus: ["Corrections techniques lourdes (sur devis)", "Création de contenus"],
  },
  "google-merchant-center": {
    livrables: ["Compte Merchant Center créé et vérifié", "Vérification de l'éligibilité de votre pays", "Flux produits corrigé : titres, images, prix, stock", "Traitement des produits refusés", "Liaison à Google Ads si vous le souhaitez", "Suivi des produits vus et cliqués"],
    delai: "2 à 4 semaines selon la taille du catalogue.",
    pourQui: ["Boutiques en ligne avec pages produits", "Vendeurs qui veulent apparaître dans Google Shopping"],
    prerequis: ["Boutique avec prix, livraison et retours visibles", "Informations légales de l'entreprise", "Catalogue exportable"],
    tarif: "Sur devis.",
    nonInclus: ["Budget publicitaire Shopping", "Création de la boutique (voir PrestaShop et Shopify)"],
  },
  "google-ads": {
    livrables: ["Cadrage : objectif, budget, zone, offre", "Compte, facturation et suivi des conversions", "Campagnes Search et annonces rédigées", "Mots-clés exclus pour éviter les clics inutiles", "Ajustements chaque semaine", "Rapport mensuel avec coût par appel ou demande"],
    delai: "Lancement 1 à 2 semaines après le cadrage.",
    pourQui: ["Entreprises qui veulent des demandes rapidement", "Lancements, promotions, offres saisonnières"],
    prerequis: ["Moyen de paiement accepté par Google", "Une offre claire", "Page d'arrivée (je peux la créer)"],
    tarif: "Honoraires de gestion sur devis. Le budget publicitaire est versé directement à Google.",
    nonInclus: ["Garantie d'un nombre de clients", "Création de visuels vidéo"],
  },
  "creation-site-prestashop": {
    livrables: ["Installation et configuration de PrestaShop", "Thème adapté au mobile", "Modules de paiement et zones de livraison", "Import de vos produits", "Pages légales et SEO de base", "Sauvegardes et formation à l'administration"],
    delai: "4 à 8 semaines selon le catalogue et les modules.",
    pourQui: ["Catalogues importants ou avec déclinaisons", "Vendeurs qui veulent maîtriser leur boutique sans abonnement de plateforme"],
    prerequis: ["Noms, photos et prix des produits", "Choix d'un hébergement (conseil inclus)", "Moyens de paiement et livraison envisagés"],
    tarif: "Sur devis. Hébergement, nom de domaine et modules payants : frais distincts.",
    nonInclus: ["Photos produits", "Maintenance mensuelle (option)"],
  },
  "creation-boutique-shopify": {
    livrables: ["Boutique Shopify configurée", "Thème personnalisé pour le mobile", "Produits importés avec titres et descriptions", "Livraison, taxes et pages légales", "Passerelles de paiement vérifiées pour votre pays", "Connexion à Analytics, Search Console et Merchant Center"],
    delai: "2 à 5 semaines selon le nombre de produits.",
    pourQui: ["Vendeurs qui veulent lancer vite", "Équipes sans développeur"],
    prerequis: ["Compte Shopify (abonnement mensuel)", "Catalogue : noms, photos, prix", "Moyens de paiement confirmés avant démarrage"],
    tarif: "Honoraires sur devis. Abonnement Shopify, applications et commissions de paiement en plus.",
    nonInclus: ["Photos produits", "Publicité payante"],
  },
  "google-analytics": {
    livrables: ["Propriété Google Analytics 4 configurée", "Google Tag Manager installé", "Suivi des appels, clics WhatsApp, formulaires et achats", "Bandeau de consentement des visiteurs", "Liaison avec Search Console et Google Ads", "Tableau de bord et rapport mensuel"],
    delai: "1 à 2 semaines.",
    pourQui: ["Sites qui ne mesurent rien ou mal", "Entreprises qui investissent en publicité"],
    prerequis: ["Accès au site ou à son administration", "Liste des actions à suivre : appel, devis, commande"],
    tarif: "Sur devis. L'outil standard est gratuit.",
    nonInclus: ["Analyses marketing avancées (option)", "Publicité payante"],
  },
};
