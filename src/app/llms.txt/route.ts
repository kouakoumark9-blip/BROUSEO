import { SITE, SERVICES } from "@/lib/site";
import { POSTS } from "@/data/blog";
import { cityPlaces, countryPlaces, placeUrl } from "@/data/places";

export const dynamic = "force-static";

export function GET() {
  const l = (t: string, u: string, d?: string) => `- [${t}](${SITE.url}${u})${d ? `: ${d}` : ""}`;
  const body = [
    `# ${SITE.name}`,
    "",
    "> Brou SEO est un consultant SEO freelance et spécialiste e-commerce basé à Abidjan (Côte d'Ivoire). Il aide les entreprises de Côte d'Ivoire et d'Afrique de l'Ouest à être visibles sur Google et Google Maps : référencement naturel (SEO), SEO local, fiche Google Business Profile, Google Search Console, Google Merchant Center, création de sites web et développement de logiciels. Langue du site : français.",
    "",
    "## Services",
    ...SERVICES.map((s) => l(s.title, `/${s.slug}`, s.short)),
    "",
    "## Informations",
    l("À propos", "/a-propos", "approche et valeurs"),
    l("Tarifs", "/tarifs", "formules sur devis"),
    l("Réalisations", "/realisations", "scénarios types de démarche"),
    l("Contact", "/contact", "réponse sous 24 h ouvrées"),
    l("Blog", "/blog"),
    ...POSTS.map((p) => l(p.title, `/blog/${p.slug}`, p.desc)),
    "",
    "## Consultant SEO par ville",
    l("Toutes les villes", "/referencement-google"),
    l("Tous les pays", "/pays"),
    ...cityPlaces().map((p) => l(`Consultant SEO ${p.inName}`, placeUrl(p))),
    "",
    "## Référencement par pays",
    ...countryPlaces().map((p) => l(`Référencement Google ${p.inName}`, placeUrl(p))),
    "",
  ].join("\n");
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
