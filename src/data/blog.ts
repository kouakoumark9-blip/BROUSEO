export type Post = { slug: string; title: string; desc: string; date: string; read: string; body: { h: string; p: string[]; ul?: string[] }[] };

export const POSTS: Post[] = [
  {
    slug: "fiche-google-business-profile-abidjan",
    title: "Créer et optimiser sa fiche Google Business Profile à Abidjan",
    desc: "Les étapes pour créer une fiche Google Business Profile complète et être visible sur Google Maps à Abidjan et en Côte d'Ivoire.",
    date: "2026-12-03", read: "5 min",
    body: [
      { h: "Pourquoi la fiche Google compte", p: ["Quand un client cherche « restaurant à Cocody » ou « pharmacie près de moi », Google affiche d'abord une carte avec quelques établissements. Une fiche complète et à jour augmente vos chances d'y figurer et donne envie d'appeler ou de venir."] },
      { h: "Les informations à renseigner", p: ["Google privilégie les fiches cohérentes et précises. Remplissez chaque champ avec des informations identiques à celles de votre site et de vos supports."], ul: ["Nom exact de l'établissement, sans mots-clés ajoutés", "Catégorie principale et catégories secondaires adaptées", "Adresse ou zone de service, numéro de téléphone et horaires", "Description claire de vos produits et services", "Photos réelles de l'extérieur, de l'intérieur, de l'équipe et des produits"] },
      { h: "Obtenir des avis sans forcer", p: ["Demandez un avis à vos clients satisfaits juste après l'achat, par WhatsApp ou en caisse, en leur envoyant le lien direct de votre fiche. Répondez à chaque avis, positif ou négatif, de façon courtoise."] },
      { h: "Publier régulièrement", p: ["Ajoutez des photos, des offres et des actualités. Une fiche vivante rassure les clients et signale à Google que votre activité est ouverte."] },
    ],
  },
  {
    slug: "seo-local-cote-d-ivoire-7-actions",
    title: "SEO local en Côte d'Ivoire : 7 actions à mettre en place",
    desc: "Sept actions concrètes pour que votre entreprise apparaisse dans les recherches locales à Abidjan, Bouaké, Yamoussoukro et ailleurs.",
    date: "2026-12-03", read: "6 min",
    body: [
      { h: "1. Choisir les bons mots-clés", p: ["Partez de ce que vos clients tapent vraiment : service + ville ou quartier, par exemple « plombier Yopougon » ou « traiteur Marcory »."] },
      { h: "2. Une page par service et par zone", p: ["Une page claire pour chaque service, et si vous couvrez plusieurs villes, une page utile par ville plutôt qu'un texte copié-collé."] },
      { h: "3. Soigner la fiche Google Business Profile", p: ["C'est souvent le premier point de contact avec vos futurs clients. Voir notre guide sur la fiche Google."] },
      { h: "4. Un site rapide sur mobile", p: ["La plupart des recherches se font sur téléphone, parfois avec une connexion limitée. Allégez les images et évitez les scripts inutiles."] },
      { h: "5. Cohérence des coordonnées", p: ["Nom, adresse et téléphone doivent être identiques partout : site, fiche Google, réseaux sociaux, annuaires."] },
      { h: "6. Des avis clients réguliers", p: ["Les avis influencent le classement local et la décision d'achat."] },
      { h: "7. Mesurer", p: ["Installez Google Search Console et un outil de mesure pour suivre positions, clics, appels et demandes de devis. Ce qui n'est pas mesuré ne peut pas être amélioré."] },
    ],
  },
  {
    slug: "vitesse-mobile-seo-afrique-de-l-ouest",
    title: "Vitesse mobile et SEO en Afrique de l'Ouest",
    desc: "Pourquoi la rapidité d'un site sur mobile est décisive en Afrique de l'Ouest, et comment l'améliorer simplement.",
    date: "2026-12-03", read: "4 min",
    body: [
      { h: "Un enjeu de réalité terrain", p: ["Beaucoup d'internautes naviguent sur smartphone avec un forfait data limité. Un site lourd se charge lentement, coûte des mégaoctets et fait fuir les visiteurs avant qu'ils ne voient votre offre."] },
      { h: "Les leviers les plus efficaces", p: ["Quelques réglages simples suffisent souvent à gagner plusieurs secondes."], ul: ["Compresser les images et utiliser des formats modernes comme WebP", "Limiter les scripts tiers et les polices", "Générer les pages à l'avance (site statique) pour un affichage immédiat", "Charger les images sous le pli à la demande"] },
      { h: "Lien avec le référencement", p: ["Google tient compte de l'expérience de page, dont la vitesse. Mais surtout, un site rapide convertit mieux : plus de visiteurs vont jusqu'à l'appel, au message WhatsApp ou à la commande."] },
    ],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
