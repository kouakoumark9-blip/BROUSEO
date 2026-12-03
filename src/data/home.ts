import type { ServicePage } from "./services";

export const HOME_PAGE: ServicePage = {
  slug: "",
  metaTitle: "Brou SEO | Consultant SEO Freelance & E-commerce",
  metaDesc: "Consultant SEO freelance à Abidjan : référencement Google, e-commerce, sites web et fiche Google Maps pour la Côte d'Ivoire et l'Afrique de l'Ouest.",
  tag: "Consultant SEO & e-commerce",
  h1: "Démarquez-vous sur Google grâce à un référencement sur mesure",
  intro: "Je suis Brou, consultant SEO freelance et spécialiste e-commerce à Abidjan. J'aide les entreprises ivoiriennes et ouest-africaines à apparaître en première page de Google et dans Google Maps, et à transformer ces visites en clients.",
  cta: "Demander un audit gratuit",
  features: [
    { title: "Présentez vos produits ou services", text: "Des pages et des fiches claires pour que vos clients voient ce que vous vendez, vos prix et comment commander." },
    { title: "Apparaissez sur Google Maps", text: "Fiche d'établissement créée, vérifiée et optimisée pour attirer les clients qui cherchent près de chez eux." },
    { title: "Vendez en ligne facilement", text: "Boutique en ligne, flux produits Google Merchant Center et paiement Mobile Money pour encaisser sans friction." },
    { title: "Mesurez chaque résultat", text: "Google Search Console et Analytics en place pour suivre positions, visites, appels et demandes de devis." },
  ],
  benefits: [
    { title: "Faites découvrir ce que vous vendez", text: "Attirez les acheteurs qui recherchent vos produits. Vos articles populaires sont mis en avant dans Google et sur votre site.", img: { src: "/produits-maps.webp", alt: "Fiche Google d'une boutique de pagnes wax avec produits, prix, services et bouton Commander sur WhatsApp" } },
    { title: "Offrez plusieurs façons d'acheter", text: "Commande en ligne, WhatsApp, appel, retrait ou livraison : chaque option est visible dès la recherche." },
    { title: "Transformez les acheteurs en clients fidèles", text: "Avis, actualités et offres pour que votre présence en ligne devienne votre seconde vitrine.", img: { src: "/clients-fideles.webp", alt: "Poignée de main entre un consultant et une cliente après un accord" } },
  ],
  result: { quote: "Mon site e-commerce est passé en première page sur mes produits phares en quatre mois. Les commandes par WhatsApp ont doublé.", author: "Gérante d'une boutique de mode, Marcory", stat: "x2 commandes" },
  insights: {
    title: "Obtenez des insights sur la façon dont vos clients vous trouvent",
    text: "Découvrez les mots-clés que vos clients saisissent pour vous trouver, et suivez les appels, les visites et les demandes de devis pour savoir comment vous touchez vos clients.",
    stats: [{ v: "3 à 6 mois", l: "pour atteindre le top 10 local" }, { v: "1 interlocuteur", l: "du diagnostic aux résultats" }],
  },
  steps: [
    { title: "Auditer", text: "J’analyse votre site, votre fiche Google et vos concurrents, gratuitement." },
    { title: "Optimiser", text: "J'optimise le site, les contenus, la fiche et la boutique selon vos priorités." },
    { title: "Me développer", text: "Suivi mensuel, rapports clairs et ajustements pour progresser durablement." },
  ],
  faq: [
    { q: "Peut-on obtenir un référencement Google sans frais d'agence ?", a: "Oui. En travaillant avec un consultant freelance, vous avez un seul interlocuteur et vous évitez les frais de structure d'une agence." },
    { q: "Combien de temps pour être en première page ?", a: "En général 3 à 6 mois pour des recherches locales comme « boutique à Abidjan », selon la concurrence et l'état de votre site." },
    { q: "Travaillez-vous en dehors d'Abidjan ?", a: "Oui, je travaille avec des entreprises dans toute la Côte d'Ivoire et en Afrique de l'Ouest, à distance ou sur place." },
    { q: "Puis-je payer par Mobile Money ?", a: "Oui, Orange Money, MTN MoMo, Wave et virement sont acceptés." },
    { q: "Le devis est-il gratuit ?", a: "Oui, le devis et le premier audit de visibilité sont gratuits et sans engagement." },
  ],
};
