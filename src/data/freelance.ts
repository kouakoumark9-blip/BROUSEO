import type { Place } from "./places/types";
import { whereOf } from "./local-services";

const lc = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const fit = (parts: string[], max: number) => { let out = ""; for (const p of parts) { const next = out ? `${out} ${p}` : p; if (next.length > max) break; out = next; } return out; };
const first = (c: string[]) => c.find((x) => x.length <= 60) ?? c[c.length - 1];

export type FreelanceCfg = {
  slug: string;
  /** libellé dans les titres : « Freelance {label} à Abidjan » */
  label: string;
  /** libellé court pour liens et fil d'Ariane */
  short: string;
  tail: string;
  mid: string;
  intro: (p: Place) => string[];
  why: { t: string; d: string }[];
  msg: (p: Place) => string;
};

const U = { t: "Un interlocuteur unique", d: "Celui qui analyse est celui qui réalise : pas de relais entre commercial, chef de projet et exécutant, donc moins de pertes d'information." };
const B = { t: "Des honoraires lisibles", d: "Devis détaillé, sans frais de structure d'agence : vous payez le travail réalisé, avec ce qui est inclus et ce qui ne l'est pas." };
const S = { t: "Un suivi direct", d: "Échanges par WhatsApp, appel ou visioconférence, et un compte rendu clair à chaque étape." };

export const FREELANCE: Record<string, FreelanceCfg> = {
  "referencement-google-seo": {
    slug: "referencement-google-seo", label: "SEO", short: "Freelance SEO", tail: "référencement Google", mid: "audit, contenus et SEO local pour être trouvé sur Google.",
    intro: (p) => [`Vous cherchez un freelance SEO ${p.inName} ? Je réalise moi-même l'audit, les corrections, les contenus et le suivi mensuel de votre référencement Google.`, `Vous restez propriétaire de votre site et de vos comptes. Je vous remets un plan d'action classé par priorité, puis des indicateurs vérifiables dans votre propre Search Console.`],
    why: [U, { t: "Des actions concrètes, pas de jargon", d: "Chaque mois, ce qui a été fait, ce qui bouge dans Google et les priorités suivantes, en langage simple." }, { t: "Aucune promesse de première place", d: "Personne ne contrôle le classement de Google. Je m'engage sur la méthode, le suivi et la transparence." }],
    msg: (p) => `Bonjour Brou SEO, je cherche un freelance SEO ${p.inName}.`,
  },
  "creation-site-web": {
    slug: "creation-site-web", label: "création de site web", short: "Freelance création de site", tail: "site web rapide", mid: "site rapide sur mobile, prêt pour Google, sans intermédiaire.",
    intro: (p) => [`Vous cherchez un freelance pour créer votre site web ${p.inName} ? Je conçois votre site de la maquette à la mise en ligne, avec un affichage rapide sur mobile et les bases du référencement.`, `Vous validez chaque étape, vous gardez le nom de domaine et les contenus, et vous êtes formé pour mettre le site à jour.`],
    why: [U, { t: "Un site pensé pour convertir", d: "Boutons d'appel et WhatsApp visibles, formulaire de devis court, pages légères sur connexion lente." }, B],
    msg: (p) => `Bonjour Brou SEO, je cherche un freelance pour créer mon site web ${p.inName}.`,
  },
  "developpement-logiciel": {
    slug: "developpement-logiciel", label: "développeur", short: "Freelance développeur", tail: "logiciel sur mesure", mid: "logiciels de gestion, stocks, facturation et automatisation.",
    intro: (p) => [`Vous cherchez un développeur freelance ${p.inName} pour un outil de gestion ? Je cadre votre besoin, je construis par étapes testables et je livre un logiciel que vos équipes savent utiliser.`, `Une première version utilisable arrive avant la version complète, pour ajuster tôt plutôt que découvrir les écarts à la fin.`],
    why: [U, { t: "Un cadrage avant le code", d: "Cahier des charges simple, maquette validée, périmètre écrit : le prix et les délais sont discutés sur des bases précises." }, S],
    msg: (p) => `Bonjour Brou SEO, je cherche un développeur freelance ${p.inName}.`,
  },
  "google-business-profile": {
    slug: "google-business-profile", label: "Google Business Profile", short: "Freelance Google Business Profile", tail: "fiche Google Maps", mid: "création, vérification et optimisation de votre fiche Maps.",
    intro: (p) => [`Vous cherchez un freelance pour votre fiche Google Business Profile ${p.inName} ? Je crée ou récupère la fiche, je l'aide à être vérifiée et je l'optimise : catégories, horaires, photos, description et avis.`, `Le but : plus d'appels, d'itinéraires et de visites sur les recherches près de chez vous.`],
    why: [U, { t: "Des avis gérés sans fraude", d: "Méthode pour obtenir de vrais avis par WhatsApp ou en caisse, réponses types. Les faux avis sont interdits et je n'en fais pas." }, S],
    msg: (p) => `Bonjour Brou SEO, je cherche un freelance pour ma fiche Google Maps ${p.inName}.`,
  },
  "google-search-console": {
    slug: "google-search-console", label: "Search Console", short: "Freelance Search Console", tail: "indexation et suivi", mid: "indexation, erreurs à corriger et rapport mensuel.",
    intro: (p) => [`Vous cherchez un freelance Google Search Console ${p.inName} ? Je vérifie votre site, soumets le plan du site, repère les pages que Google n'indexe pas et classe les corrections par priorité.`, `Vous recevez un rapport mensuel avec les requêtes, les pages et les clics.`],
    why: [U, { t: "Des corrections classées", d: "Une liste d'erreurs avec ce qui est urgent, ce qui peut attendre et ce qui est sans effet." }, B],
    msg: (p) => `Bonjour Brou SEO, je cherche un freelance Search Console ${p.inName}.`,
  },
  "google-merchant-center": {
    slug: "google-merchant-center", label: "Merchant Center", short: "Freelance Merchant Center", tail: "flux produits Google", mid: "compte validé, flux produits corrigé et produits visibles.",
    intro: (p) => [`Vous cherchez un freelance Google Merchant Center ${p.inName} ? Je crée et valide votre compte, je corrige votre flux produits et je traite les produits refusés.`, `Je vérifie d'abord l'éligibilité de votre pays pour éviter de travailler sur une fonction indisponible.`],
    why: [U, { t: "Une vérification préalable", d: "L'éligibilité de votre marché et de votre boutique est contrôlée avant le démarrage, pas après." }, S],
    msg: (p) => `Bonjour Brou SEO, je cherche un freelance Merchant Center ${p.inName}.`,
  },
  "google-ads": {
    slug: "google-ads", label: "Google Ads", short: "Freelance Google Ads", tail: "campagnes Search", mid: "campagnes, suivi des appels et budget que vous contrôlez.",
    intro: (p) => [`Vous cherchez un freelance Google Ads ${p.inName} ? Je crée vos campagnes, règle le suivi des appels, des messages WhatsApp et des devis, et j'ajuste chaque semaine.`, `Votre budget publicitaire est plafonné par vous et versé directement à Google ; mes honoraires de gestion sont distincts.`],
    why: [U, { t: "Un budget plafonné", d: "Plafond quotidien, mots-clés exclus, ajustements hebdomadaires : le budget sert à générer des demandes, pas des clics inutiles." }, S],
    msg: (p) => `Bonjour Brou SEO, je cherche un freelance Google Ads ${p.inName}.`,
  },
  "creation-site-prestashop": {
    slug: "creation-site-prestashop", label: "PrestaShop", short: "Freelance PrestaShop", tail: "boutique en ligne", mid: "boutique PrestaShop avec paiement, livraison et SEO.",
    intro: (p) => [`Vous cherchez un freelance PrestaShop ${p.inName} ? Je crée votre boutique : installation, thème adapté au mobile, modules de paiement et de livraison, import des produits et formation.`, `Je vérifie avec vous les moyens de paiement réellement disponibles dans votre pays avant de commencer.`],
    why: [U, { t: "Une boutique qui vous appartient", d: "PrestaShop est libre : pas d'abonnement à la plateforme, vous gardez le code et les données." }, B],
    msg: (p) => `Bonjour Brou SEO, je cherche un freelance PrestaShop ${p.inName}.`,
  },
  "creation-boutique-shopify": {
    slug: "creation-boutique-shopify", label: "Shopify", short: "Freelance Shopify", tail: "boutique prête à vendre", mid: "boutique Shopify, paiement vérifié et lancement rapide.",
    intro: (p) => [`Vous cherchez un freelance Shopify ${p.inName} ? Je configure votre boutique : thème adapté au mobile, produits importés, livraison, pages légales et connexion à Google.`, `Avant de construire, je vérifie les passerelles de paiement compatibles avec votre pays et les frais à prévoir.`],
    why: [U, { t: "Un lancement rapide", d: "Plateforme hébergée : moins de technique à gérer, boutique souvent prête en quelques semaines." }, B],
    msg: (p) => `Bonjour Brou SEO, je cherche un freelance Shopify ${p.inName}.`,
  },
  "google-analytics": {
    slug: "google-analytics", label: "Google Analytics", short: "Freelance Google Analytics", tail: "GA4 et Tag Manager", mid: "installation GA4, suivi des appels, WhatsApp et ventes.",
    intro: (p) => [`Vous cherchez un freelance Google Analytics ${p.inName} ? J'installe GA4 et Google Tag Manager et je règle le suivi des appels, des clics WhatsApp, des formulaires et des ventes.`, `Le suivi respecte le choix du visiteur grâce à un bandeau de consentement.`],
    why: [U, { t: "Des événements utiles", d: "On suit ce qui rapporte (appels, devis, commandes), pas des dizaines d'indicateurs sans usage." }, S],
    msg: (p) => `Bonjour Brou SEO, je cherche un freelance Google Analytics ${p.inName}.`,
  },
};

export const FREELANCE_SLUGS = Object.keys(FREELANCE);

export function freelanceMeta(cfg: FreelanceCfg, p: Place) {
  const where = whereOf(p);
  const wc = p.countrySlug !== "cote-d-ivoire" && p.kind !== "pays";
  const t = [
    ...(wc ? [`Freelance ${cfg.label} ${p.inName} (${p.countryName}) : devis`] : []),
    `Freelance ${cfg.label} ${where} : ${cfg.tail}`,
    `Freelance ${cfg.label} ${p.inName} : ${cfg.tail}`,
    `Freelance ${cfg.label} ${p.inName} : devis`,
    `Freelance ${cfg.label} ${p.inName}`,
  ];
  const title = first(t);
  const s = p.sectors.slice(0, 2).map((x) => lc(x.name));
  let desc = fit([`Freelance ${cfg.label} ${where} :`, cfg.mid, s.length ? `Pour ${s.join(", ")}.` : "", "Devis sous 24 h."].filter(Boolean), 155);
  if (desc.length < 100) desc = `Freelance ${cfg.label} ${where} : ${cfg.mid} Devis sous 24 h.`;
  return { title, desc };
}
