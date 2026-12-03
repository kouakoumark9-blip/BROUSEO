import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/templates/PageShell";
import { SERVICES } from "@/lib/site";
import { POSTS } from "@/data/blog";
import { cityPlaces, countryPlaces, placeUrl } from "@/data/places";

export const metadata: Metadata = { title: { absolute: "Plan du site : services SEO, villes et pays couverts" }, description: "Toutes les pages : référencement Google, création de site web, Google Ads, villes de Côte d'Ivoire, pays d'Afrique de l'Ouest, blog et mentions légales.", alternates: { canonical: "/plan-du-site" } };

function Group({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <section>
      <h2 className="text-xl font-medium text-ink">{title}</h2>
      <ul className="mt-3 space-y-1.5 text-sm text-slate-700">{links.map(([h, t]) => <li key={h}><Link href={h} className="hover:underline">{t}</Link></li>)}</ul>
    </section>
  );
}

export default function Page() {
  return (
    <>
      <PageHero crumb="Plan du site" title="Plan du site" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-3">
        <Group title="Pages principales" links={[["/", "Accueil"], ["/a-propos", "À propos"], ["/realisations", "Réalisations"], ["/tarifs", "Tarifs"], ["/blog", "Blog"], ["/contact", "Contact"], ["/referencement-google", "Référencement par ville"], ["/pays", "Référencement par pays"]]} />
        <Group title="Services" links={SERVICES.map((s) => [`/${s.slug}`, s.title])} />
        <Group title="Blog" links={POSTS.map((p) => [`/blog/${p.slug}`, p.title])} />
        <Group title="Villes" links={cityPlaces().map((p) => [placeUrl(p), `Consultant SEO ${p.inName}`])} />
        <Group title="Pays" links={countryPlaces().map((p) => [placeUrl(p), `Référencement ${p.inName}`])} />
        <Group title="Informations" links={[["/mentions-legales", "Mentions légales"], ["/politique-de-confidentialite", "Politique de confidentialité"]]} />
      </div>
    </>
  );
}
