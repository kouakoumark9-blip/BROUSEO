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
  {
    slug: "google-search-console-guide-debutant",
    title: "Google Search Console : le guide pour débutant",
    desc: "Comprendre et utiliser Google Search Console pour savoir comment Google voit votre site, quelles pages sont indexées et quoi corriger.",
    date: "2026-12-03", read: "6 min",
    body: [
      { h: "À quoi sert Search Console", p: ["Search Console est un outil gratuit de Google qui montre comment votre site apparaît dans les résultats de recherche. Vous y voyez les requêtes qui vous amènent des visiteurs, le nombre de clics, les pages indexées et les erreurs détectées.", "C'est le premier outil à installer quand on veut améliorer son référencement, car il montre ce que Google constate réellement, et non ce que l'on suppose."] },
      { h: "Installer et vérifier votre site", p: ["Ajoutez votre site dans Search Console puis prouvez que vous en êtes propriétaire, par un enregistrement DNS, une balise HTML ou votre compte Google Analytics. Une fois la propriété vérifiée, envoyez l'adresse de votre plan du site (sitemap.xml) pour que Google découvre toutes vos pages."] },
      { h: "Les trois rapports à consulter en priorité", p: ["Pour ne pas se perdre, concentrez-vous sur trois rapports."], ul: ["Performances : requêtes, clics, impressions, position moyenne.", "Pages : pages indexées, non indexées et leur motif.", "Expérience : ergonomie mobile et vitesse des pages."] },
      { h: "Lire les chiffres sans se tromper", p: ["Une impression est un affichage de votre page dans les résultats, même si personne ne la voit en défilant. Le taux de clic est le rapport entre clics et impressions. La position moyenne est une moyenne : elle varie selon la personne, l'appareil et le lieu.", "Une page très affichée mais peu cliquée a souvent besoin d'un titre et d'une description plus clairs."] },
      { h: "Que faire concrètement chaque mois", p: ["Chaque mois, repérez les pages qui progressent, celles qui reculent et les requêtes sur lesquelles vous apparaissez en deuxième page. Améliorez d'abord celles-ci : un enrichissement du contenu suffit souvent à les faire monter. Corrigez ensuite les erreurs d'indexation signalées."] },
    ],
  },
  {
    slug: "mots-cles-seo-afrique-de-l-ouest",
    title: "Choisir ses mots-clés SEO en Afrique de l'Ouest",
    desc: "Comment trouver les mots que vos clients tapent vraiment sur Google en Côte d'Ivoire et en Afrique de l'Ouest, et les utiliser sur vos pages.",
    date: "2026-12-03", read: "6 min",
    body: [
      { h: "Partir de vos clients, pas de vos idées", p: ["Un mot-clé est une expression tapée dans Google. Le bon choix ne dépend pas de ce que vous trouvez joli, mais de ce que vos clients écrivent. Un traiteur dira peut-être « traiteur mariage Abidjan », un client cherchera « prix traiteur pour 100 personnes ». Les deux formulations méritent d'être traitées."] },
      { h: "Les quatre types de recherche", p: ["Distinguer l'intention derrière chaque recherche aide à choisir la bonne page."], ul: ["Information : « comment créer une fiche Google ».", "Comparaison : « meilleur hébergeur pour boutique en ligne ».", "Achat : « prix », « devis », « commander », « livraison ».", "Local : « près de moi », nom de ville ou de quartier."] },
      { h: "Intégrer la dimension locale", p: ["En Afrique de l'Ouest, les recherches mentionnent souvent un quartier ou une commune : Cocody, Marcory, Yopougon, Plateau. Créer des pages utiles pour chaque zone que vous desservez augmente vos chances d'apparaître pour ces recherches précises."] },
      { h: "Une page, une intention", p: ["Chaque page doit viser une intention principale. Deux pages qui visent la même requête se concurrencent. Regroupez-les ou différenciez clairement leurs sujets."] },
      { h: "Où placer les mots-clés", p: ["Placez l'expression principale dans le titre de la page, le titre principal, l'introduction, quelques sous-titres, l'adresse de la page et la description. Écrivez ensuite naturellement : un texte bourré de répétitions est pénalisant et pénible à lire."] },
    ],
  },
  {
    slug: "avis-google-obtenir-repondre",
    title: "Avis Google : comment en obtenir et y répondre",
    desc: "Une méthode simple et honnête pour recueillir des avis Google authentiques, répondre aux avis négatifs et améliorer votre visibilité locale.",
    date: "2026-12-03", read: "5 min",
    body: [
      { h: "Pourquoi les avis comptent", p: ["Les avis influencent à la fois le choix des clients et la visibilité locale de votre fiche. Une note élevée associée à des commentaires détaillés rassure avant même la première visite."] },
      { h: "Demander un avis au bon moment", p: ["Le meilleur moment est juste après un achat ou un service réussi, quand le client est satisfait. Envoyez-lui le lien direct de votre fiche par WhatsApp, ou montrez un code QR en caisse. Un message court et poli suffit."] },
      { h: "Ce qu'il ne faut pas faire", p: ["Google interdit certaines pratiques, et les enfreindre peut faire supprimer des avis, voire sanctionner la fiche."], ul: ["Acheter ou fabriquer de faux avis.", "Offrir une récompense en échange d'un avis positif.", "Filtrer pour ne solliciter que les clients satisfaits sur la fiche officielle.", "Demander à vos employés d'écrire des avis."] },
      { h: "Répondre aux avis positifs", p: ["Remerciez de façon personnalisée en mentionnant un détail du commentaire. Cela montre que vous lisez vos avis et encourage d'autres clients à en laisser."] },
      { h: "Répondre aux avis négatifs", p: ["Restez calme, remerciez pour le retour, reconnaissez le problème s'il est réel et proposez une solution ou un contact direct. Votre réponse est lue par tous les futurs clients : elle prouve votre sérieux, même quand l'avis est sévère."] },
    ],
  },
  {
    slug: "creer-boutique-en-ligne-mobile-money",
    title: "Créer une boutique en ligne avec paiement Mobile Money",
    desc: "Les points essentiels pour lancer une boutique en ligne en Côte d'Ivoire : choix de la solution, paiement mobile, fiches produits et visibilité sur Google.",
    date: "2026-12-03", read: "6 min",
    body: [
      { h: "Choisir une solution adaptée", p: ["Plusieurs solutions existent : plateformes clés en main comme Shopify ou PrestaShop, ou boutique sur mesure. Le choix dépend du nombre de produits, de votre budget, de vos besoins de personnalisation et de la disponibilité des moyens de paiement locaux."] },
      { h: "Le paiement mobile", p: ["Beaucoup de clients préfèrent payer par Orange Money, MTN Money, Moov Money ou Wave. Vérifiez quelles solutions de paiement sont compatibles avec votre plateforme et proposez aussi le paiement à la livraison si votre activité s'y prête. Un parcours de paiement court limite l'abandon de panier."] },
      { h: "Des fiches produits qui vendent", p: ["Une bonne fiche produit contient un titre clair, plusieurs photos réelles, un prix visible, la disponibilité, les délais de livraison et une description utile : matière, dimensions, entretien, usage. Évitez les textes copiés chez un fournisseur, qui n'apportent rien à Google."] },
      { h: "Livraison et confiance", p: ["Indiquez clairement les zones livrées, les tarifs et les délais. Affichez un numéro de contact et un lien WhatsApp. Ajoutez vos mentions légales et vos conditions de vente : elles rassurent et sont attendues."] },
      { h: "Se faire trouver sur Google", p: ["Optimisez les titres et descriptions des produits, créez des pages de catégories claires et, si votre pays est éligible, envoyez vos produits à Google Merchant Center. Mesurez ensuite vos visites et vos commandes avec Search Console et un outil d'analyse d'audience."] },
    ],
  },
  {
    slug: "referencement-naturel-ou-publicite-google",
    title: "SEO ou publicité Google Ads : que choisir ?",
    desc: "Différences, avantages et limites du référencement naturel et de la publicité Google Ads, pour décider selon votre budget et vos objectifs.",
    date: "2026-12-03", read: "5 min",
    body: [
      { h: "Deux façons d'apparaître sur Google", p: ["Le référencement naturel (SEO) vise à apparaître dans les résultats gratuits. La publicité Google Ads place votre annonce en haut des résultats, moyennant un paiement, généralement au clic. Les deux répondent à des besoins différents."] },
      { h: "Le SEO : lent mais durable", p: ["Le SEO demande du temps avant de produire des résultats, souvent plusieurs semaines à plusieurs mois. En contrepartie, une page bien positionnée continue d'attirer des visiteurs sans payer chaque clic."] },
      { h: "La publicité : rapide mais temporaire", p: ["Une campagne Google Ads peut générer des visites dès sa mise en ligne, ce qui est utile pour un lancement ou une offre limitée. Quand le budget s'arrête, les visites s'arrêtent aussi."] },
      { h: "Comment choisir", p: ["Voici quelques repères pour décider."], ul: ["Besoin de résultats très rapides : publicité, avec un budget testé progressivement.", "Objectif de long terme et budget limité : SEO en priorité.", "Concurrence forte sur vos mots-clés : combinez les deux.", "Activité locale : commencez par la fiche Google Business Profile."] },
      { h: "Les combiner intelligemment", p: ["Le SEO et la publicité se complètent. Les données de la publicité (requêtes qui convertissent) alimentent le contenu du site, et un site bien référencé réduit la dépendance aux annonces. Je vous aide à répartir l'effort selon votre situation."] },
    ],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
