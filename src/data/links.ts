/** Maillage interne éditorial : services complémentaires et articles liés. */
export const RELATED_SERVICES: Record<string, string[]> = {
  "referencement-google-seo": ["google-search-console", "google-business-profile", "google-analytics", "creation-site-web"],
  "creation-site-web": ["referencement-google-seo", "google-analytics", "google-search-console", "creation-site-prestashop"],
  "developpement-logiciel": ["creation-site-web", "google-analytics", "creation-boutique-shopify"],
  "google-business-profile": ["referencement-google-seo", "google-search-console", "google-ads"],
  "google-search-console": ["referencement-google-seo", "google-analytics", "creation-site-web"],
  "google-merchant-center": ["creation-site-prestashop", "creation-boutique-shopify", "google-ads", "google-analytics"],
  "google-ads": ["google-analytics", "google-merchant-center", "referencement-google-seo", "google-business-profile"],
  "creation-site-prestashop": ["google-merchant-center", "creation-boutique-shopify", "google-analytics", "referencement-google-seo"],
  "creation-boutique-shopify": ["google-merchant-center", "creation-site-prestashop", "google-analytics", "google-ads"],
  "google-analytics": ["google-search-console", "google-ads", "referencement-google-seo", "creation-site-web"],
};

/** Articles de blog : services concernés et lectures proches. */
export const POST_LINKS: Record<string, { services: string[]; posts: string[] }> = {
  "fiche-google-business-profile-abidjan": { services: ["google-business-profile", "referencement-google-seo"], posts: ["avis-google-obtenir-repondre", "seo-local-cote-d-ivoire-7-actions"] },
  "seo-local-cote-d-ivoire-7-actions": { services: ["referencement-google-seo", "google-business-profile"], posts: ["fiche-google-business-profile-abidjan", "mots-cles-seo-afrique-de-l-ouest", "vitesse-mobile-seo-afrique-de-l-ouest"] },
  "vitesse-mobile-seo-afrique-de-l-ouest": { services: ["creation-site-web", "referencement-google-seo"], posts: ["refonte-site-garder-referencement", "seo-local-cote-d-ivoire-7-actions"] },
  "google-search-console-guide-debutant": { services: ["google-search-console", "referencement-google-seo"], posts: ["google-analytics-4-evenements-pme", "refonte-site-garder-referencement"] },
  "mots-cles-seo-afrique-de-l-ouest": { services: ["referencement-google-seo", "creation-site-web"], posts: ["seo-local-cote-d-ivoire-7-actions", "geo-visibilite-reponses-ia"] },
  "avis-google-obtenir-repondre": { services: ["google-business-profile"], posts: ["fiche-google-business-profile-abidjan", "seo-local-cote-d-ivoire-7-actions"] },
  "creer-boutique-en-ligne-mobile-money": { services: ["creation-site-prestashop", "creation-boutique-shopify", "google-merchant-center"], posts: ["shopify-ou-prestashop-afrique-de-l-ouest", "google-analytics-4-evenements-pme"] },
  "referencement-naturel-ou-publicite-google": { services: ["referencement-google-seo", "google-ads"], posts: ["premiere-place-garantie-google-arnaque", "google-analytics-4-evenements-pme"] },
  "geo-visibilite-reponses-ia": { services: ["referencement-google-seo"], posts: ["mots-cles-seo-afrique-de-l-ouest", "google-search-console-guide-debutant"] },
  "premiere-place-garantie-google-arnaque": { services: ["referencement-google-seo", "google-ads"], posts: ["referencement-naturel-ou-publicite-google", "mots-cles-seo-afrique-de-l-ouest"] },
  "refonte-site-garder-referencement": { services: ["creation-site-web", "google-search-console"], posts: ["vitesse-mobile-seo-afrique-de-l-ouest", "google-search-console-guide-debutant"] },
  "shopify-ou-prestashop-afrique-de-l-ouest": { services: ["creation-boutique-shopify", "creation-site-prestashop"], posts: ["creer-boutique-en-ligne-mobile-money", "google-analytics-4-evenements-pme"] },
  "google-analytics-4-evenements-pme": { services: ["google-analytics", "google-ads"], posts: ["google-search-console-guide-debutant", "referencement-naturel-ou-publicite-google"] },
};

export const postsForService = (slug: string) => Object.entries(POST_LINKS).filter(([, v]) => v.services.includes(slug)).map(([k]) => k);
