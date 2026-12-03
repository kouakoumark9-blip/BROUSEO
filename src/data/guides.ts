export type Section = { h: string; p: string[]; ul?: string[] };
export type Guide = { title: string; sections: Section[] };

export const GUIDES: Record<string, Guide> = {
  "": {
    title: "Le référencement Google expliqué simplement",
    sections: [
      { h: "Pourquoi être visible sur Google change votre activité", p: [
        "Aujourd'hui, un client qui cherche un commerce, un prestataire ou un produit commence presque toujours par son téléphone. Il tape une recherche comme « restaurant à Cocody », « boutique de pagnes Abidjan » ou « agence de communication Plateau » et choisit parmi les premiers résultats. Si votre entreprise n'y figure pas, elle n'existe pas pour lui, même si votre service est meilleur que celui de vos concurrents.",
        "Le référencement, ou SEO, regroupe tout ce qui permet à Google de comprendre votre activité et de la proposer aux bonnes personnes, au bon moment. Contrairement à la publicité, qui s'arrête quand le budget s'arrête, un bon référencement continue de produire des visites et des demandes dans la durée."] },
      { h: "Les trois leviers que je travaille ensemble", p: [
        "Un référencement efficace repose rarement sur une seule action. Je travaille trois leviers qui se renforcent mutuellement :"],
        ul: [
          "Le site : des pages rapides sur mobile, bien structurées, avec un contenu clair qui répond précisément aux questions de vos clients.",
          "Google Maps et la fiche Google Business Profile : l'identité de votre établissement (adresse, horaires, photos, avis) qui vous fait apparaître dans les recherches locales.",
          "La mesure : Google Search Console et un outil d'analyse d'audience pour savoir ce qui fonctionne, ce qui doit être corrigé et ce que vos visiteurs font réellement." ] },
      { h: "Comment je travaille avec vous", p: [
        "Chaque projet commence par un échange pour comprendre votre activité, vos clients, votre zone et vos objectifs. Je regarde ensuite l'état de votre présence actuelle : site, fiche Google, réseaux, concurrents locaux. Je vous remets un plan d'action priorisé, avec ce qui apporte le plus d'effet en premier.",
        "La mise en œuvre est ensuite suivie dans le temps : je vous envoie des indicateurs simples (positions, visites, appels, demandes de devis) et nous ajustons ensemble. Vous gardez un interlocuteur unique du début à la fin."] },
      { h: "Un référencement pensé pour l'Afrique de l'Ouest", p: [
        "Les habitudes de recherche et d'achat en Côte d'Ivoire et en Afrique de l'Ouest ont leurs particularités : navigation majoritairement mobile, connexions parfois lentes, WhatsApp comme canal de contact privilégié, paiement par Mobile Money. J'en tiens compte à chaque étape : pages légères, boutons d'appel et de message bien visibles, parcours de commande simples.",
        "Je tiens aussi compte de la géographie. Un commerce de Yopougon, de Bouaké ou de Dakar n'a pas les mêmes concurrents ni les mêmes recherches. C'est pourquoi le site propose des pages dédiées par ville et par pays."] },
      { h: "Ce que le SEO ne peut pas promettre", p: [
        "Personne ne peut garantir une position précise sur Google : les algorithmes évoluent et la concurrence aussi. Un consultant sérieux s'engage sur une méthode, sur des actions concrètes et sur un suivi transparent, pas sur un classement. Les premiers effets apparaissent en général après plusieurs semaines, et les résultats se consolident sur plusieurs mois.",
        "Ce que je peux vous garantir, c'est un travail propre, sans technique risquée, et des comptes rendus clairs pour que vous sachiez toujours où vous en êtes."] },
    ],
  },

  "referencement-google-seo": {
    title: "Guide du référencement Google (SEO) pour votre entreprise",
    sections: [
      { h: "Qu'est-ce que le SEO et à quoi sert-il ?", p: [
        "Le SEO (Search Engine Optimization) désigne l'ensemble des actions qui améliorent la visibilité d'un site dans les résultats naturels de Google, c'est-à-dire ceux qui ne sont pas des publicités. Son objectif n'est pas seulement d'attirer des visiteurs, mais d'attirer des visiteurs qui cherchent exactement ce que vous proposez et qui sont prêts à vous contacter ou à acheter.",
        "Un site bien référencé gagne en notoriété, en crédibilité et en demandes entrantes, sans payer chaque clic. C'est un investissement qui s'accumule : chaque page utile et chaque amélioration technique continue de travailler pour vous."] },
      { h: "Les quatre piliers de mon accompagnement", p: [
        "Je structure le travail autour de quatre piliers, dans cet ordre de priorité :"],
        ul: [
          "Technique : vitesse, affichage mobile, structure des pages, balises, plan du site et données structurées, pour que Google puisse explorer et comprendre votre site sans obstacle.",
          "Contenu : pages et articles qui répondent aux vraies questions de vos clients, rédigés dans leur langage et enrichis d'exemples locaux.",
          "Local : fiche Google Business Profile, cohérence des coordonnées, pages par ville ou quartier, avis clients.",
          "Autorité : liens et mentions de sources fiables (annuaires, médias, partenaires) qui renforcent la confiance accordée à votre site." ] },
      { h: "La recherche de mots-clés : partir de vos clients", p: [
        "Tout commence par les mots que vos clients tapent réellement. Je cherche les requêtes à forte intention (par exemple « devis », « prix », « près de moi », « livraison ») plutôt que les termes trop généraux. Je tiens compte du français courant, de l'orthographe variable sur mobile et des noms de quartiers.",
        "Chaque page de votre site reçoit ensuite un objectif de recherche clair. Cette organisation évite de mettre plusieurs pages en concurrence pour la même requête et facilite la lecture pour Google comme pour le visiteur."] },
      { h: "Un site rapide et lisible sur mobile", p: [
        "La vitesse d'affichage influence à la fois le classement et la décision du visiteur. Sur une connexion limitée, une page lourde est abandonnée avant même d'être affichée. Je compresse les images, limite les scripts inutiles, choisis des formats modernes et privilégie les pages générées à l'avance.",
        "La lisibilité compte autant : titres explicites, paragraphes courts, boutons d'appel et de message WhatsApp bien visibles, formulaire simple. Un visiteur qui comprend en quelques secondes ce que vous faites est un visiteur qui reste."] },
      { h: "Les erreurs courantes que j'aide à éviter", p: [
        "Beaucoup de sites perdent en visibilité à cause d'erreurs simples et évitables :"],
        ul: [
          "Un même texte copié sur plusieurs pages, qui brouille le signal envoyé à Google.",
          "Des titres de page vagues (« Accueil », « Nos services ») qui ne contiennent aucun mot recherché.",
          "Des images très lourdes qui ralentissent tout le site.",
          "Un site invisible sur mobile ou difficile à utiliser au pouce.",
          "Des coordonnées différentes d'un site, d'une fiche Google ou d'un réseau social à l'autre.",
          "L'achat de liens douteux, qui expose le site à des pénalités." ] },
      { h: "Suivi, rapports et délais réalistes", p: [
        "Je mets en place Google Search Console et un outil d'analyse d'audience dès le départ. Vous recevez un rapport régulier avec des indicateurs concrets : requêtes sur lesquelles vous apparaissez, clics, pages les plus vues, appels et demandes de devis.",
        "Sur un site neuf ou peu travaillé, les premiers mouvements apparaissent en général au bout de quelques semaines et les résultats se consolident sur plusieurs mois. Les délais varient selon le secteur, la concurrence et l'état de départ. Je vous donne toujours une estimation honnête, jamais une promesse de position."] },
    ],
  },

  "creation-site-web": {
    title: "Guide de la création de site web performant",
    sections: [
      { h: "À quoi sert votre site : définir l'objectif avant le design", p: [
        "Un site n'est pas une simple vitrine : c'est un outil qui doit produire un résultat précis, comme des appels, des messages WhatsApp, des demandes de devis ou des commandes. Avant de dessiner la moindre page, je définis avec vous l'objectif principal, le public visé et l'action que chaque visiteur doit pouvoir faire en quelques secondes.",
        "Cette étape évite les sites jolis mais inefficaces. Elle guide aussi les choix techniques : site vitrine, site avec blog, boutique en ligne ou catalogue de produits."] },
      { h: "Un site pensé pour le mobile en premier", p: [
        "La majorité de vos visiteurs arrivera depuis un téléphone. Je conçois donc d'abord la version mobile : textes lisibles sans zoom, boutons assez grands, menu simple, numéro de téléphone et bouton WhatsApp toujours accessibles. La version ordinateur est ensuite adaptée à partir de cette base.",
        "Les images sont compressées, les polices limitées et les scripts réduits au strict nécessaire pour que le site reste fluide même avec un forfait data limité."] },
      { h: "Ce que contient un site professionnel", p: [
        "Selon votre activité, le site comprend en général :"],
        ul: [
          "Une page d'accueil qui explique en une phrase qui vous êtes, ce que vous faites et où.",
          "Une page par service ou par catégorie de produits, avec des informations précises et des photos réelles.",
          "Une page À propos qui rassure : qui vous êtes, comment vous travaillez, quelle zone vous couvrez.",
          "Un formulaire de contact simple, un bouton d'appel et un lien WhatsApp.",
          "Les pages légales (mentions légales, politique de confidentialité) et un bandeau de consentement aux cookies si vous mesurez l'audience.",
          "Un blog ou des pages de conseils si vous voulez attirer des visiteurs par vos contenus." ] },
      { h: "Un site prêt pour Google dès le premier jour", p: [
        "Le référencement n'est pas ajouté après coup : il fait partie de la construction. Chaque page reçoit un titre et une description uniques, une structure de titres claire, une adresse propre et des données structurées qui aident Google à comprendre votre activité. Un plan du site est généré automatiquement et soumis à Google Search Console.",
        "Cela évite les corrections coûteuses plus tard et donne à votre site de meilleures chances d'être indexé rapidement."] },
      { h: "Boutique en ligne et paiement mobile", p: [
        "Si vous vendez en ligne, je mets en place un parcours d'achat court : fiche produit claire, panier, paiement par Mobile Money ou autre moyen adapté à votre clientèle, et confirmation par message. Les fiches produits sont rédigées pour être comprises par vos clients et par Google.",
        "Selon l'éligibilité de votre pays, vos produits peuvent aussi être envoyés vers Google Merchant Center pour apparaître dans les résultats Shopping."] },
      { h: "Mise en ligne, formation et suite", p: [
        "À la livraison, je vous montre comment modifier un texte, ajouter une photo ou publier un article sans dépendre de moi pour chaque changement. Je reste disponible pour la maintenance, les mises à jour et l'évolution du site selon vos besoins.",
        "Le délai et le prix dépendent du nombre de pages, des fonctionnalités et de la boutique éventuelle. Je vous remets un devis détaillé après avoir compris votre projet."] },
    ],
  },

  "developpement-logiciel": {
    title: "Guide du développement de logiciel sur mesure",
    sections: [
      { h: "Quand un logiciel sur mesure est-il justifié ?", p: [
        "Un logiciel sur mesure devient pertinent quand vos outils actuels ne correspondent plus à votre façon de travailler : tableurs trop lourds, tâches répétitives faites à la main, informations dispersées entre plusieurs messageries, erreurs de saisie ou perte de temps pour produire un devis, une facture ou un suivi de livraison.",
        "Avant de développer quoi que ce soit, je vérifie s'il n'existe pas déjà un outil adapté et abordable. Si c'est le cas, je vous le dis : le meilleur logiciel est celui qui répond à votre besoin au coût le plus juste."] },
      { h: "Exemples de besoins courants", p: [
        "Les demandes les plus fréquentes concernent des outils simples mais très utiles au quotidien :"],
        ul: [
          "Suivi des commandes, des stocks ou des livraisons.",
          "Génération automatique de devis et de factures.",
          "Tableaux de bord pour suivre les ventes, les demandes clients ou l'activité d'une équipe.",
          "Espace client ou espace partenaire avec connexion sécurisée.",
          "Automatisation de messages, de rappels ou de relances par e-mail ou WhatsApp.",
          "Connexion entre votre site, votre boutique et vos outils de gestion." ] },
      { h: "Ma méthode : comprendre, cadrer, livrer par étapes", p: [
        "Je commence par un atelier de cadrage pour comprendre votre fonctionnement réel, qui utilise l'outil, avec quelles données et pour obtenir quel résultat. Je rédige ensuite un cahier des charges simple, validé avec vous, qui précise ce qui est inclus et ce qui ne l'est pas.",
        "Le développement se fait par étapes courtes. Vous voyez le logiciel évoluer, vous testez, vous corrigez avant que tout soit terminé. Cette méthode limite les mauvaises surprises et garantit que l'outil final sert vraiment."] },
      { h: "Sécurité, données et fiabilité", p: [
        "Un logiciel d'entreprise manipule des informations sensibles : clients, commandes, paiements. J'applique des pratiques de base indispensables : accès protégés par identifiants, droits adaptés à chaque utilisateur, sauvegardes, communications chiffrées et données limitées au strict nécessaire.",
        "Vous restez propriétaire de vos données. Je vous explique clairement où elles sont hébergées et comment les récupérer."] },
      { h: "Maintenance et évolution", p: [
        "Un logiciel vit : vos besoins changent, des correctifs sont nécessaires et les outils sur lesquels il s'appuie évoluent. Je propose un suivi après la livraison, avec correction des anomalies et ajout de fonctionnalités par étapes.",
        "Le tarif est établi sur devis fixe après cadrage, afin que vous connaissiez le coût avant de vous engager."] },
    ],
  },

  "google-business-profile": {
    title: "Guide de la fiche Google Business Profile (Google Maps)",
    sections: [
      { h: "Qu'est-ce qu'une fiche Google Business Profile ?", p: [
        "La fiche Google Business Profile, auparavant appelée Google My Business, est la carte d'identité de votre établissement sur Google. C'est elle qui s'affiche dans Google Maps et dans le bloc de résultats locaux, avec votre nom, votre adresse, vos horaires, vos photos, vos avis et vos boutons d'action (appeler, itinéraire, site web).",
        "Pour un commerce, un restaurant, un cabinet ou un prestataire de service, c'est souvent le premier contact avec un futur client. Une fiche complète et soignée inspire confiance avant même la première visite."] },
      { h: "Comment Google choisit les fiches à afficher", p: [
        "Pour les recherches locales, Google s'appuie surtout sur trois critères : la pertinence (votre fiche correspond-elle à ce que la personne cherche ?), la distance (êtes-vous proche de l'endroit où elle se trouve ?) et la notoriété (votre établissement est-il connu et bien noté ?).",
        "Vous ne pouvez pas changer la distance, mais vous pouvez agir sur la pertinence en complétant soigneusement la fiche, et sur la notoriété en obtenant des avis authentiques et en étant présent de manière cohérente sur le web."] },
      { h: "Ce que j'optimise sur votre fiche", p: [
        "Je prends en charge la création ou la reprise de la fiche, puis je la complète de façon rigoureuse :"],
        ul: [
          "Nom exact de l'établissement, sans mots-clés ajoutés artificiellement.",
          "Catégorie principale bien choisie et catégories secondaires pertinentes.",
          "Adresse ou zone de service, téléphone, horaires et horaires exceptionnels.",
          "Description claire de vos produits et services, rédigée pour vos clients.",
          "Photos réelles : extérieur, intérieur, équipe, produits, réalisations.",
          "Produits ou services listés avec leur description.",
          "Liens utiles : site web, prise de rendez-vous, menu, commande." ] },
      { h: "La vérification de la fiche", p: [
        "Google demande de vérifier que l'établissement existe réellement avant d'afficher toutes les informations. Selon les cas, la vérification se fait par appel, message, e-mail ou vidéo. Je vous accompagne pour que cette étape se passe sans blocage, notamment pour les activités sans local fixe ou sans enseigne.",
        "Une fiche non vérifiée ou suspendue pour une information incohérente peut disparaître des résultats : la rigueur sur les informations est donc essentielle."] },
      { h: "Les avis clients : obtenir, répondre, progresser", p: [
        "Les avis pèsent à la fois sur le classement et sur la décision du client. Je vous aide à mettre en place une méthode simple et honnête : demander un avis après un achat réussi, partager le lien direct de la fiche par WhatsApp ou en caisse, et ne jamais acheter ni fabriquer d'avis, ce qui est interdit par Google.",
        "Répondre à chaque avis, positif ou négatif, avec courtoisie, montre le sérieux de votre établissement. Une réponse claire à un avis négatif peut même rassurer les futurs clients."] },
      { h: "Animer la fiche dans le temps", p: [
        "Une fiche vivante est mieux perçue. Je vous propose un rythme réaliste de publication : nouvelles photos, offres, actualités et événements. Je suis aussi les statistiques de la fiche (vues, appels, demandes d'itinéraire, clics vers le site) pour vérifier ce qui fonctionne et ajuster.",
        "La fiche doit rester cohérente avec votre site, vos réseaux sociaux et vos autres annuaires : même nom, même adresse, même numéro partout."] },
    ],
  },

  "google-search-console": {
    title: "Guide de Google Search Console pour piloter votre référencement",
    sections: [
      { h: "À quoi sert Google Search Console ?", p: [
        "Google Search Console est l'outil gratuit de Google qui vous montre comment votre site est vu et exploré. Il indique quelles recherches affichent votre site, combien de personnes cliquent, quelles pages sont indexées et quels problèmes techniques empêchent certaines pages d'apparaître.",
        "Sans cet outil, vous naviguez à vue : vous ne savez pas si Google a bien trouvé vos nouvelles pages ni pourquoi une page ne reçoit aucune visite. C'est le tableau de bord de base de tout référencement sérieux."] },
      { h: "Ce que j'installe et configure", p: [
        "Je mets en place la propriété Search Console de votre site et je vérifie sa configuration complète :"],
        ul: [
          "Vérification de la propriété du site et ajout des utilisateurs autorisés.",
          "Envoi du plan du site (sitemap) pour que Google découvre toutes vos pages.",
          "Contrôle du fichier robots.txt, pour qu'aucune page utile ne soit bloquée par erreur.",
          "Vérification de la version préférée du site (avec ou sans www, https) et des redirections.",
          "Liaison avec l'outil d'analyse d'audience pour croiser les données." ] },
      { h: "Comprendre le rapport de performances", p: [
        "Le rapport de performances est le plus utile au quotidien. Il affiche les requêtes sur lesquelles votre site apparaît, le nombre d'impressions (affichages), de clics, le taux de clic et la position moyenne. En le lisant, on repère les pages qui apparaissent sans être cliquées, signe qu'un titre ou une description doit être amélioré.",
        "On repère aussi des requêtes pertinentes sur lesquelles vous apparaissez en deuxième page : ce sont souvent les meilleures opportunités, car un petit effort suffit à les faire monter."] },
      { h: "L'indexation : vérifier que Google voit vos pages", p: [
        "Le rapport d'indexation indique quelles pages sont dans l'index de Google et lesquelles sont exclues, avec le motif : page explorée mais non indexée, page bloquée, doublon, erreur de redirection. Je traite ces motifs un par un pour que vos pages importantes soient bien prises en compte.",
        "Pour une nouvelle page ou une page mise à jour, je demande l'inspection de l'adresse et son indexation afin d'accélérer sa prise en compte."] },
      { h: "Expérience de page et problèmes techniques", p: [
        "Search Console signale aussi des problèmes d'ergonomie mobile, de vitesse et de données structurées. Je les corrige selon leur gravité et je vérifie que l'amélioration est bien prise en compte par Google.",
        "Je surveille également les alertes de sécurité et les actions manuelles, rares mais sérieuses, qui peuvent faire disparaître un site des résultats."] },
      { h: "Un suivi régulier et des décisions concrètes", p: [
        "Chaque mois, je lis les données avec vous et je les traduis en actions concrètes : pages à enrichir, titres à réécrire, sujets d'articles à créer, erreurs à corriger. L'outil gratuit de Google devient ainsi un véritable levier de décision, au lieu d'un tableau de bord que personne ne consulte.",
        "Je facture l'installation, l'analyse et l'accompagnement, pas l'outil lui-même."] },
    ],
  },

  "google-merchant-center": {
    title: "Guide de Google Merchant Center pour les boutiques en ligne",
    sections: [
      { h: "Que permet Google Merchant Center ?", p: [
        "Google Merchant Center est l'outil dans lequel vous envoyez la liste de vos produits à Google : nom, photo, prix, disponibilité, description. Grâce à ces informations, vos produits peuvent apparaître dans l'onglet Shopping, dans les résultats de recherche et dans d'autres espaces de Google, avec leur image et leur prix.",
        "C'est un moyen puissant de présenter vos articles à des personnes qui sont déjà en train de chercher à acheter, avec une information visuelle plus parlante qu'un simple lien texte."] },
      { h: "Éligibilité : vérifier avant de s'engager", p: [
        "La disponibilité des fonctionnalités Shopping dépend du pays de votre boutique et de celui de vos clients, ainsi que des règles de Google, qui évoluent. Avant tout travail, je vérifie l'éligibilité de votre situation et je vous indique clairement ce qui est possible aujourd'hui et ce qui ne l'est pas.",
        "Si votre pays n'est pas encore pris en charge, nous pouvons tout de même optimiser les fiches produits de votre site pour le référencement naturel et préparer le flux pour le jour où cela sera possible."] },
      { h: "Ce que je mets en place", p: [
        "Je gère l'ensemble du parcours technique et éditorial :"],
        ul: [
          "Création et validation du compte, vérification et revendication du site web.",
          "Préparation du flux de produits, depuis votre boutique ou un tableur.",
          "Titres produits clairs, descriptions utiles et attributs complets (marque, couleur, taille, état).",
          "Photos conformes aux exigences de Google : fond propre, bonne définition, sans texte superposé.",
          "Informations de livraison, de retour et de prix à jour.",
          "Correction des produits refusés et des avertissements." ] },
      { h: "La qualité du flux : la clé de la visibilité", p: [
        "Un flux incomplet ou incohérent est la cause la plus fréquente de produits refusés ou peu visibles. Les informations du flux doivent correspondre exactement à celles affichées sur la page produit : même prix, même disponibilité, même nom. Un écart peut entraîner un refus.",
        "Je mets en place un contrôle régulier pour détecter rapidement un produit en rupture, un prix modifié ou une image qui ne s'affiche plus."] },
      { h: "Fiches gratuites et publicité Shopping", p: [
        "Les fiches de produits gratuites permettent d'apparaître dans l'onglet Shopping sans payer par clic. La publicité Shopping, elle, est payante et facultative : elle augmente la visibilité de vos produits les plus rentables. Je vous aide à décider si elle est pertinente pour vous, avec un budget maîtrisé.",
        "Je vous conseille toujours de commencer par la qualité du flux et des pages produits avant d'investir en publicité."] },
      { h: "Suivi des ventes et amélioration continue", p: [
        "Je suis les produits qui reçoivent des affichages, des clics et des ventes, et j'ajuste les titres, les images et les prix en conséquence. L'objectif est de concentrer vos efforts sur les produits qui rapportent le plus.",
        "Vous recevez un compte rendu régulier, avec les actions réalisées et les pistes d'amélioration."] },
    ],
  },
  "google-ads": {
    title: "Guide de Google Ads pour les entreprises locales",
    sections: [
      { h: "Qu'est-ce que Google Ads ?", p: [
        "Google Ads est la plateforme publicitaire de Google. Elle permet d'afficher une annonce en haut des résultats de recherche, dans Google Maps ou sur d'autres espaces, au moment où une personne tape une recherche qui correspond à votre activité. Vous ne payez en général que lorsqu'une personne clique sur votre annonce.",
        "Pour une entreprise locale, c'est un moyen de gagner de la visibilité rapidement, par exemple pour un lancement, une offre limitée ou une période où la concurrence est forte."] },
      { h: "Les types de campagnes que j'utilise", p: ["Selon votre objectif, je choisis le format le plus adapté :"],
        ul: ["Campagnes Search : annonces texte sur les recherches précises de vos clients (« plombier Cocody », « traiteur mariage Abidjan »).",
          "Annonces locales et Maps : pour attirer des appels, des itinéraires et des visites en boutique.",
          "Campagnes Shopping : pour afficher vos produits avec photo et prix, si votre pays est éligible et que votre flux Merchant Center est valide.",
          "Remarketing : rappeler votre offre aux personnes qui ont déjà visité votre site." ] },
      { h: "Construire une campagne qui ne gaspille pas le budget", p: [
        "Une bonne campagne commence par le choix des mots-clés : des recherches à forte intention (devis, prix, près de moi), complétées par des mots-clés exclus pour écarter les clics sans intérêt. Je règle ensuite la zone géographique, les horaires de diffusion et l'appareil (mobile en priorité).",
        "Les annonces doivent répondre exactement à la recherche et mener vers une page rapide, claire, avec un bouton d'appel et un lien WhatsApp. Une annonce bien réglée sur une page lente ou confuse gaspille tout de même votre budget."] },
      { h: "Mesurer ce qui compte vraiment", p: [
        "Le nombre de clics ne suffit pas. Je mets en place le suivi des conversions : appels, messages WhatsApp, formulaires de devis, commandes. Cela permet de calculer le coût par demande et de couper ce qui ne rapporte rien.",
        "Chaque semaine, j'examine les termes de recherche réels, je retire les mots inutiles, j'ajuste les enchères et je teste de nouvelles annonces."] },
      { h: "Google Ads et référencement naturel : un duo", p: [
        "La publicité apporte des visites immédiates mais temporaires. Le référencement apporte des visites durables mais plus lentes à obtenir. Les données des campagnes, notamment les recherches qui convertissent, servent aussi à orienter vos contenus SEO.",
        "Je vous aide à répartir votre effort entre les deux selon votre budget et vos objectifs."] },
      { h: "Budget, honoraires et transparence", p: [
        "Le budget publicitaire est versé directement à Google depuis votre compte : vous gardez la maîtrise de la dépense. Mes honoraires de création et de gestion sont distincts et indiqués dans un devis détaillé.",
        "Vous recevez un rapport régulier avec les dépenses, les résultats et les décisions prises. Aucune promesse de résultat chiffré : seulement une méthode claire et un suivi honnête."] },
    ],
  },

  "creation-site-prestashop": {
    title: "Guide : créer une boutique en ligne avec PrestaShop",
    sections: [
      { h: "Qu'est-ce que PrestaShop ?", p: [
        "PrestaShop est un logiciel e-commerce libre, utilisé dans le monde entier. Vous l'installez sur un hébergement choisi par vous, ce qui vous donne une grande liberté : thèmes, modules, fonctions sur mesure et accès complet aux données de votre boutique.",
        "En contrepartie, la boutique demande un hébergement correct, des mises à jour régulières et une configuration soignée. C'est précisément ce que je prends en charge, pour que vous puissiez vous concentrer sur vos produits et vos clients."] },
      { h: "Pour quels projets est-il adapté ?", p: ["PrestaShop convient bien lorsque votre activité a des besoins particuliers ou que vous voulez garder la maîtrise de votre boutique :"],
        ul: ["Catalogues de plusieurs dizaines ou centaines de produits avec déclinaisons (tailles, couleurs, formats).", "Règles de livraison par ville ou par zone, retrait en boutique, paiement à la livraison.", "Besoin de fonctions sur mesure : devis, tarifs professionnels, vente en gros et au détail.", "Volonté d'éviter un abonnement mensuel à une plateforme fermée."] },
      { h: "Ce que comprend la création", p: [
        "Je commence par cadrer votre catalogue, vos zones de livraison, vos moyens de paiement et vos pages obligatoires (conditions de vente, mentions légales, politique de retour). J'installe ensuite PrestaShop, je choisis ou adapte un thème léger, je configure les modules nécessaires et j'importe vos produits.",
        "Je prépare aussi le référencement : structure des catégories, titres et descriptions des produits, URL propres, données structurées, sitemap, connexion à Google Search Console et à Google Analytics 4. Avant la mise en ligne, nous testons ensemble le parcours de commande complet."] },
      { h: "Paiement, livraison et confiance", p: [
        "Le paiement est un point sensible dans la région. Les solutions disponibles varient d'un pays à l'autre : carte bancaire, paiement à la livraison, Mobile Money via des modules ou passerelles compatibles. Je vérifie les options réelles pour votre pays avant de démarrer, sans promettre une fonction qui ne serait pas disponible.",
        "Pour rassurer vos clients, la boutique affiche clairement les délais, les frais de livraison, les conditions de retour et un moyen de vous joindre rapidement, par exemple WhatsApp."] },
      { h: "Après la mise en ligne", p: [
        "Une boutique vit : stocks, prix, nouveautés, promotions. Je vous forme à l'administration et je peux assurer un suivi mensuel : mises à jour de sécurité, sauvegardes, optimisation des pages et suivi des ventes.",
        "Pour apporter du trafic, le référencement naturel, la fiche Google Maps si vous avez un point de vente, Google Merchant Center et Google Ads peuvent être ajoutés progressivement. Les résultats dépendent du secteur et de la concurrence ; aucune vente n'est garantie."] },
    ],
  },

  "creation-boutique-shopify": {
    title: "Guide : lancer une boutique Shopify adaptée à l'Afrique de l'Ouest",
    sections: [
      { h: "Pourquoi choisir Shopify ?", p: [
        "Shopify est une plateforme e-commerce hébergée : l'hébergement, la sécurité et les mises à jour sont gérés par la plateforme. Vous payez un abonnement mensuel et vous gagnez en simplicité. C'est une bonne option si vous voulez lancer rapidement et gérer vous-même votre boutique sans équipe technique."] },
      { h: "Ce qu'il faut vérifier avant de se lancer", p: ["Quelques points dépendent de votre pays et doivent être confirmés avant de construire la boutique :"],
        ul: ["Les passerelles de paiement disponibles pour votre pays et votre devise.", "Le mode d'encaissement (carte, Mobile Money via une application ou une passerelle tierce, paiement à la livraison).", "Les frais : abonnement, applications, commissions de paiement.", "La logistique : transporteurs ou livreurs, zones desservies, délais annoncés."] },
      { h: "Ce que je configure", p: [
        "Je crée la boutique, j'adapte un thème pour qu'il soit rapide et lisible sur mobile, je rédige ou structure les pages essentielles et j'importe vos produits avec des titres et descriptions pensés pour la recherche. Les zones de livraison, les taxes et les pages légales sont paramétrées pour votre marché.",
        "Je connecte également Google Analytics 4, Google Search Console et, selon l'éligibilité de votre pays, Google Merchant Center pour afficher vos produits dans Google Shopping."] },
      { h: "Convertir les visiteurs en clients", p: [
        "Une boutique ne vend pas toute seule. Des fiches produits claires, de belles photos, un prix lisible, un bouton WhatsApp pour poser une question et un processus de commande court font la différence, surtout sur téléphone.",
        "Les avis clients, les informations de livraison et une page « Qui sommes-nous » contribuent aussi à la confiance, essentielle quand le client ne vous connaît pas encore."] },
      { h: "Faire connaître la boutique", p: [
        "Une fois la boutique en ligne, le trafic vient de plusieurs sources : référencement naturel, Google Maps si vous avez un point de vente, réseaux sociaux, Google Ads. Je peux vous accompagner sur les leviers Google et sur la mesure des résultats. Les délais et résultats varient selon votre secteur et la concurrence."] },
    ],
  },

  "google-analytics": {
    title: "Guide : comprendre et utiliser Google Analytics 4",
    sections: [
      { h: "À quoi sert Google Analytics ?", p: [
        "Google Analytics 4 mesure ce que font les visiteurs sur votre site : d'où ils viennent, quelles pages ils lisent, combien de temps ils restent et quelles actions ils réalisent. Cela permet de savoir si votre site, vos annonces et votre référencement produisent des résultats concrets.",
        "Search Console, de son côté, montre votre visibilité dans Google avant le clic. Les deux outils se complètent et je les relie pour avoir une vision complète."] },
      { h: "Les actions que je mesure", p: ["Un bon suivi ne se limite pas au nombre de visites. Je configure les événements qui comptent pour votre activité :"],
        ul: ["Clics sur le numéro de téléphone et sur le bouton WhatsApp.", "Envois de formulaire de contact ou de demande de devis.", "Pour une boutique : vues de produit, ajouts au panier, début de commande et achats.", "Clics sur l'itinéraire ou l'adresse, si pertinent."] },
      { h: "Google Tag Manager et consentement", p: [
        "J'utilise Google Tag Manager pour gérer les balises sans modifier le code du site à chaque changement. Le suivi respecte le choix du visiteur : un bandeau de consentement permet d'accepter ou de refuser les mesures d'audience.",
        "Cette approche est plus propre, plus durable et mieux adaptée aux exigences de confidentialité."] },
      { h: "Lire les rapports sans se noyer", p: [
        "Analytics propose beaucoup de rapports. Je retiens ceux qui servent vos décisions : sources de trafic, pages les plus visitées, pages qui amènent des demandes, performance des annonces. Vous recevez un compte rendu clair, avec trois ou quatre priorités concrètes.",
        "Les données prennent du temps à devenir fiables : il faut quelques semaines de mesure pour tirer des conclusions utiles."] },
    ],
  },
};
