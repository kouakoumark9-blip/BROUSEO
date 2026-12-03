import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Crumbs } from "@/components/templates/PageShell";
import { cityPlaces, countryPlaces, placeUrl } from "@/data/places";

export const metadata: Metadata = {
  title: { absolute: "Consultant SEO en Afrique de l'Ouest : SEO par pays" },
  description: "Consultant SEO freelance : référencement Google, Google Maps et sites web dans 16 pays d'Afrique de l'Ouest, avec les grandes villes de chaque pays.",
  alternates: { canonical: "/pays" },
};

export default function Page() {
  const cities = cityPlaces();
  const countries = countryPlaces();
  return (
    <>
      <Crumbs items={[{ name: "Pays", path: "/pays" }]} />
      <PageHero crumb="Pays" title="Référencement Google dans toute l'Afrique de l'Ouest" intro="Choisissez votre pays pour découvrir l'accompagnement SEO, les spécificités du marché local et les grandes villes couvertes." />
      <section className="mx-auto max-w-4xl px-4 pt-14 text-lg leading-relaxed text-slate-700">
        <p>Chaque pays a ses habitudes de recherche, ses moyens de paiement et ses villes économiques. Les pages ci-dessous présentent le marché local, les secteurs actifs, les paiements mobiles courants et les villes où j'accompagne les entreprises, à distance, par WhatsApp et visioconférence.</p>
        <p className="mt-4">Si votre ville n'apparaît pas, écrivez-moi : l'accompagnement fonctionne partout où vos clients vous cherchent sur Google.</p>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {countries.map((c, i) => {
            const list = cities.filter((x) => x.countrySlug === c.countrySlug);
            return (
              <li key={c.slug} className={`${["bg-white shadow-xl shadow-slate-300/50", "bg-sand", "bg-sage"][i % 3]} rounded-xl p-7`}>
                <h2 className="text-2xl font-medium text-ink"><Link href={placeUrl(c)} className="hover:underline">SEO {c.inName}</Link></h2>
                {list.length > 0 && <ul className="mt-4 flex flex-wrap gap-2">{list.map((v) => <li key={v.slug}><Link href={placeUrl(v)} className="inline-block rounded-full border border-ink/20 px-3 py-1 text-sm text-ink hover:bg-ink hover:text-white">{v.name}</Link></li>)}</ul>}
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
