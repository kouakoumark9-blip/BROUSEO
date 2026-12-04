import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Crumbs } from "@/components/templates/PageShell";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { FREELANCE, FREELANCE_SLUGS } from "@/data/freelance";

export const metadata: Metadata = {
  title: { absolute: "Freelance SEO, e-commerce et Google en Afrique francophone" },
  description: "Freelance SEO, Google Ads, Analytics, PrestaShop, Shopify et sites web en Afrique francophone : choisissez votre service, votre pays et votre ville.",
  alternates: { canonical: "/freelance" },
};

export default function Page() {
  return (
    <>
      <Crumbs items={[{ name: "Freelance", path: "/freelance" }]} />
      <PageHero crumb="Freelance" title="Freelance : 10 services, dans tous les pays francophones" intro="Un seul interlocuteur du cadrage au suivi. Choisissez le service, puis votre pays ou votre ville." />
      <section className="mx-auto max-w-7xl px-4 py-16">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FREELANCE_SLUGS.map((s) => <ServiceCard key={s} slug={s} title={FREELANCE[s].short} text={FREELANCE[s].mid} href={`/freelance/${s}`} />)}
        </ul>
        <p className="mt-10 text-sm text-slate-600">Vous préférez parcourir par zone ? Consultez <Link href="/pays" className="underline">les pays</Link> ou <Link href="/referencement-google" className="underline">toutes les villes</Link>.</p>
      </section>
    </>
  );
}
