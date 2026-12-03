export const SITE = {
  name: "Brou SEO",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://seo-afrique.vercel.app",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contact@brouseo.com",
  phone: "+225 07 00 00 00 00",
  whatsapp: "2250700000000",
  address: { locality: "Abidjan", country: "CI", region: "Lagunes" },
  ga4: process.env.NEXT_PUBLIC_GA4_ID ?? "",
  gtm: process.env.NEXT_PUBLIC_GTM_ID ?? "",
  gsc: process.env.NEXT_PUBLIC_GSC_VERIFICATION ?? "",
};

export const whatsappLink = (msg = "Bonjour Brou SEO, je souhaite un devis.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;

export const SERVICES = [
  { slug: "referencement-google-seo", title: "Référencement Google (SEO)", short: "Soyez visible en première page de Google.", icon: "search" },
  { slug: "creation-site-web", title: "Création de sites web", short: "Un site moderne et performant.", icon: "globe" },
  { slug: "developpement-logiciel", title: "Développement de logiciels", short: "Automatisez et innovez.", icon: "code" },
  { slug: "google-business-profile", title: "Google Business Profile (fiche Google Maps)", short: "Attirez plus de clients près de chez vous.", icon: "pin" },
  { slug: "google-search-console", title: "Google Search Console", short: "Analysez et améliorez votre référencement.", icon: "chart" },
  { slug: "google-merchant-center", title: "Google Merchant Center (boutiques en ligne)", short: "Vendez en ligne facilement.", icon: "cart" },
  { slug: "google-ads", title: "Google Ads (publicité Google)", short: "Des annonces qui apportent des appels et des devis.", icon: "rocket" },
] as const;

export const NAV = [
  { href: "/", label: "Accueil" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];
