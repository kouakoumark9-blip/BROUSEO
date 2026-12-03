import type { Place } from "./places/types";
import { PLACES } from "./places";

const lc = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const fit = (parts: string[], max: number) => { let out = ""; for (const p of parts) { const next = out ? `${out} ${p}` : p; if (next.length > max) break; out = next; } return out; };
const first = (c: string[]) => c.find((x) => x.length <= 60) ?? c[c.length - 1];

export const whereOf = (p: Place) => {
  const parent = p.parent ? PLACES.find((x) => x.slug === p.parent) : undefined;
  return parent ? `${p.inName}, ${parent.name}` : p.inName;
};

export type LocalCfg = {
  slug: string;
  /** libellé court pour liens et fil d'Ariane */
  label: string;
  titles: (p: Place, where: string, withCountry: boolean) => string[];
  descLead: (where: string) => string;
  descMid: string;
  h1: (p: Place) => string;
  lead: (p: Place) => string[];
  sectorAngle: (sector: string, p: Place) => string;
  extraFaq: (p: Place) => { q: string; a: string }[];
  enBref: (p: Place) => [string, string][];
  msg: (p: Place) => string;
};

const sectors = (p: Place) => p.sectors.slice(0, 3).map((x) => lc(x.name));
const sectorTxt = (p: Place) => { const s = sectors(p); return s.length ? s.join(", ") : "commerces et services"; };
const districtTxt = (p: Place) => p.districts.slice(0, 3).join(", ");
const countryTitle = (p: Place, withCountry: boolean, base: (x: string) => string) =>
  withCountry && p.kind !== "pays" ? [base(`${p.inName} (${p.countryName})`)] : [];

export const LOCAL: Record<string, LocalCfg> = {
  "creation-site-prestashop": {
    slug: "creation-site-prestashop", label: "Site PrestaShop",
    titles: (p, w, wc) => [...countryTitle(p, wc, (x) => `Création site PrestaShop ${x} : e-commerce`), `Création site PrestaShop ${w} : e-commerce`, `Création site PrestaShop ${p.inName} : e-commerce`, `Site PrestaShop ${p.inName}`],
    descLead: (w) => `Création de site e-commerce PrestaShop ${w} :`, descMid: "boutique sur mesure, paiement mobile, livraison et référencement Google.",
    h1: (p) => `Création de site e-commerce PrestaShop ${p.inName}`,
    lead: (p) => [
      `Vous voulez vendre en ligne ${p.inName} avec une boutique qui vous appartient ? Je crée votre site e-commerce avec PrestaShop : catalogue, paiement, livraison et référencement Google, pensés pour les clients de la région.`,
      p.kind === "pays" ? `J'accompagne des vendeurs ${p.inName}, de la boutique de quartier à la marque qui veut développer ses ventes, à distance par WhatsApp et visioconférence.` : `Que vous soyez dans ${sectorTxt(p)}, la boutique est conçue pour être rapide sur mobile et simple à gérer, avec une organisation de livraison adaptée à ${p.name}${p.districts.length ? ` et à ses zones comme ${districtTxt(p)}` : ""}.`,
    ],
    sectorAngle: (s, p) => `Une entreprise de ${lc(s)} ${p.inName} peut présenter son catalogue, accepter des commandes et organiser la livraison depuis une boutique PrestaShop, sans dépendre uniquement des réseaux sociaux.`,
    extraFaq: (p) => [
      { q: `Combien de temps pour créer une boutique PrestaShop ${p.inName} ?`, a: "Comptez en général 4 à 8 semaines selon le nombre de produits, les modules et le design. Je vous donne un calendrier précis dans le devis." },
      { q: `Le paiement mobile est-il possible ${p.inName} ?`, a: `Cela dépend des modules et passerelles disponibles pour ${p.kind === "pays" ? p.name : p.countryName}. Je vérifie la compatibilité avant de démarrer et je vous propose les solutions fiables.` },
    ],
    enBref: (p) => [["Solution", "PrestaShop, e-commerce libre et personnalisable"], ["Où ?", `${p.inName}, à distance ou sur place selon le projet`], ["Inclus", "Boutique, paiement, livraison, SEO de base, formation"], ["Délai indicatif", "4 à 8 semaines"], ["Tarif", "Sur devis, selon votre projet"], ["Réponse", "Sous 24 h ouvrées"]],
    msg: (p) => `Bonjour Brou SEO, je souhaite un devis pour une boutique PrestaShop ${p.inName}.`,
  },
  "creation-boutique-shopify": {
    slug: "creation-boutique-shopify", label: "Boutique Shopify",
    titles: (p, w, wc) => [...countryTitle(p, wc, (x) => `Boutique Shopify ${x} : création et SEO`), `Boutique Shopify ${w} : création et référencement`, `Boutique Shopify ${p.inName} : création et SEO`, `Boutique Shopify ${p.inName}`],
    descLead: (w) => `Création de boutique Shopify ${w} :`, descMid: "design mobile, paiement et livraison adaptés, référencement Google.",
    h1: (p) => `Création de boutique Shopify ${p.inName}`,
    lead: (p) => [
      `Vous souhaitez lancer rapidement une boutique en ligne ${p.inName} ? Je crée et configure votre boutique Shopify : design mobile, produits, livraison, pages légales et préparation pour Google.`,
      p.kind === "pays" ? `Avant de commencer, je vérifie avec vous les moyens de paiement réellement disponibles ${p.inName}, car ils varient d'un pays à l'autre.` : `Pour des activités comme ${sectorTxt(p)}, Shopify permet de lancer sans équipe technique. Je vérifie avec vous les moyens de paiement disponibles pour ${p.countryName} avant de construire la boutique.`,
    ],
    sectorAngle: (s, p) => `Pour une activité de ${lc(s)} ${p.inName}, une boutique Shopify permet de lancer vite, de gérer les commandes soi-même et de mettre en avant ses produits avec un design clair sur mobile.`,
    extraFaq: (p) => [
      { q: `Shopify convient-il aux vendeurs ${p.inName} ?`, a: `Oui pour beaucoup de projets, à condition de vérifier les passerelles de paiement et la logistique disponibles pour ${p.kind === "pays" ? p.name : p.countryName}. Je réalise cette vérification avant de démarrer.` },
      { q: `Quels frais prévoir pour une boutique Shopify ${p.inName} ?`, a: "L'abonnement mensuel Shopify, d'éventuelles applications et les commissions de paiement s'ajoutent à mes honoraires de création, qui sont sur devis." },
    ],
    enBref: (p) => [["Solution", "Shopify, plateforme e-commerce hébergée"], ["Où ?", `${p.inName}, à distance ou sur place selon le projet`], ["Inclus", "Boutique, produits, livraison, SEO de base, formation"], ["Délai indicatif", "2 à 5 semaines"], ["Tarif", "Sur devis, abonnement Shopify en plus"], ["Réponse", "Sous 24 h ouvrées"]],
    msg: (p) => `Bonjour Brou SEO, je souhaite un devis pour une boutique Shopify ${p.inName}.`,
  },
  "google-analytics": {
    slug: "google-analytics", label: "Google Analytics 4",
    titles: (p, w, wc) => [...countryTitle(p, wc, (x) => `Consultant Google Analytics ${x} : GA4`), `Consultant Google Analytics ${w} : GA4 et suivi`, `Consultant Google Analytics ${p.inName} : GA4`, `Google Analytics ${p.inName}`],
    descLead: (w) => `Consultant Google Analytics 4 ${w} :`, descMid: "installation GA4 et Tag Manager, suivi des appels, clics WhatsApp et ventes.",
    h1: (p) => `Google Analytics 4 : installation et suivi ${p.inName}`,
    lead: (p) => [
      `Savoir d'où viennent vos clients et ce qui les pousse à vous contacter change la façon de décider. J'installe et configure Google Analytics 4 et Google Tag Manager pour les entreprises ${p.inName}.`,
      `Pour ${sectorTxt(p)}, je mesure ce qui compte vraiment : appels, clics WhatsApp, demandes de devis, commandes. Vous obtenez des rapports simples pour décider quoi améliorer en priorité.`,
    ],
    sectorAngle: (s, p) => `Une entreprise de ${lc(s)} ${p.inName} peut mesurer les appels, les messages WhatsApp et les demandes générés par son site, et voir quelles pages ou quelles annonces les produisent.`,
    extraFaq: (p) => [
      { q: `Pourquoi installer Google Analytics ${p.inName} ?`, a: `Pour savoir combien de visiteurs vous recevez, d'où ils viennent et combien se transforment en appels, messages ou commandes, plutôt que de décider au hasard.` },
      { q: "Le suivi respecte-t-il la vie privée des visiteurs ?", a: "Oui : la mesure d'audience est déclenchée selon le choix du visiteur grâce à un bandeau de consentement, et la configuration suit les bonnes pratiques de confidentialité." },
    ],
    enBref: (p) => [["Outils", "Google Analytics 4 et Google Tag Manager"], ["Où ?", `${p.inName}, à distance`], ["Inclus", "Installation, événements, consentement, rapport"], ["Délai indicatif", "1 à 2 semaines"], ["Tarif", "Sur devis"], ["Réponse", "Sous 24 h ouvrées"]],
    msg: (p) => `Bonjour Brou SEO, je souhaite configurer Google Analytics 4 ${p.inName}.`,
  },
  "google-ads": {
    slug: "google-ads", label: "Google Ads",
    titles: (p, w, wc) => [...countryTitle(p, wc, (x) => `Consultant Google Ads ${x} : annonces locales`), `Consultant Google Ads ${w} : annonces locales`, `Consultant Google Ads ${p.inName} : annonces`, `Google Ads ${p.inName}`],
    descLead: (w) => `Consultant Google Ads ${w} :`, descMid: "campagnes Search et Maps, budget maîtrisé, suivi des appels et des demandes.",
    h1: (p) => `Consultant Google Ads ${p.inName} : annonces locales`,
    lead: (p) => [
      `Vous voulez que votre entreprise apparaisse en haut de Google dès qu'un client cherche ce que vous proposez ${p.inName} ? Je crée et gère vos campagnes Google Ads, avec un budget plafonné que vous contrôlez.`,
      p.kind === "pays" ? `Je cible les villes et les recherches qui comptent pour vous ${p.inName}, et je suis les appels, messages WhatsApp et demandes de devis générés.` : `Pour ${sectorTxt(p)}, je cible ${p.name}${p.districts.length ? ` et des zones comme ${districtTxt(p)}` : ""}, et je suis les appels, messages WhatsApp et demandes de devis générés.`,
    ],
    sectorAngle: (s, p) => `Une entreprise de ${lc(s)} ${p.inName} peut afficher une annonce uniquement sur les recherches locales qui l'intéressent et mesurer le coût de chaque appel ou demande de devis.`,
    extraFaq: (p) => [
      { q: `Quel budget Google Ads prévoir ${p.inName} ?`, a: "Cela dépend de votre secteur et de la concurrence. Nous fixons un budget de départ raisonnable, plafonné par jour, puis nous ajustons selon les résultats. Le budget publicitaire est versé à Google, mes honoraires sont distincts." },
      { q: "Google Ads donne-t-il des résultats immédiats ?", a: "Les annonces peuvent générer des visites dès leur mise en ligne, mais les réglages s'affinent sur plusieurs semaines. Aucun résultat précis n'est garanti." },
    ],
    enBref: (p) => [["Service", "Création et gestion de campagnes Google Ads"], ["Où ?", `${p.inName}, ciblage local précis`], ["Inclus", "Campagne, annonces, suivi des conversions, rapport"], ["Budget publicitaire", "Plafonné, versé directement à Google"], ["Honoraires", "Sur devis"], ["Réponse", "Sous 24 h ouvrées"]],
    msg: (p) => `Bonjour Brou SEO, je souhaite un devis Google Ads ${p.inName}.`,
  },
};

export function localMeta(cfg: LocalCfg, p: Place) {
  const where = whereOf(p);
  const title = first(cfg.titles(p, where, p.countrySlug !== "cote-d-ivoire"));
  const s = p.sectors.slice(0, 2).map((x) => lc(x.name));
  let desc = fit([cfg.descLead(where), cfg.descMid, s.length ? `Pour ${s.join(", ")}.` : "", "Devis sous 24 h."].filter(Boolean), 155);
  if (desc.length < 100) desc = `${cfg.descLead(where)} ${cfg.descMid} Devis sous 24 h.`;
  return { title, desc, where };
}
