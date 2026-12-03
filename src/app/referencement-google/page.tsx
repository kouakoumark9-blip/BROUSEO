import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Crumbs } from "@/components/templates/PageShell";
import { cityPlaces, placeUrl } from "@/data/places";

export const metadata: Metadata = {
  title: { absolute: "Consultant SEO par ville : Abidjan, Dakar, Lomé, Accra" },
  description: "Trouvez un consultant SEO freelance près de chez vous : Abidjan, Dakar, Bamako, Lomé, Cotonou, Accra, Lagos et plus de 90 villes d'Afrique de l'Ouest.",
  alternates: { canonical: "/referencement-google" },
};

export default function Page() {
  const cities = cityPlaces().filter((c) => !c.parent);
  const groups = new Map<string, typeof cities>();
  for (const c of cities) groups.set(c.countryName, [...(groups.get(c.countryName) ?? []), c]);
  return (
    <>
      <Crumbs items={[{ name: "Référencement par ville", path: "/referencement-google" }]} />
      <PageHero crumb="Référencement par ville" title="Un consultant SEO près de chez vous, partout en Afrique de l'Ouest" intro="Pages dédiées aux grandes villes de Côte d'Ivoire et de 15 autres pays : marché local, secteurs, quartiers desservis et questions fréquentes." />
      <section className="mx-auto max-w-7xl space-y-10 px-4 py-16">
        {[...groups.entries()].map(([country, list]) => (
          <div key={country}>
            <h2 className="text-2xl font-medium text-ink">{country}</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {list.map((v) => <li key={v.slug}><Link href={placeUrl(v)} className="inline-block rounded-full border border-ink/20 px-4 py-1.5 text-sm text-ink hover:bg-ink hover:text-white">{v.name}</Link></li>)}
            </ul>
          </div>
        ))}
      </section>
    </>
  );
}
