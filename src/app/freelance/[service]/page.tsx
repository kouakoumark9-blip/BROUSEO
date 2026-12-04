import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, Crumbs } from "@/components/templates/PageShell";
import { PLACES } from "@/data/places";
import { FREELANCE, FREELANCE_SLUGS } from "@/data/freelance";

export const dynamicParams = false;
export function generateStaticParams() { return FREELANCE_SLUGS.map((service) => ({ service })); }

type Props = { params: Promise<{ service: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cfg = FREELANCE[(await params).service];
  if (!cfg) return {};
  const title = `${cfg.short} en Afrique francophone : par pays et ville`;
  const description = `${cfg.short} : ${cfg.mid} Choisissez votre pays ou votre ville parmi plus de 100 villes francophones d'Afrique.`;
  const t = title.length <= 60 ? title : `${cfg.short} en Afrique francophone`;
  return { title: { absolute: t }, description: description.length <= 155 ? description : `${cfg.short} dans toute l'Afrique francophone : choisissez votre pays ou votre ville. Devis sous 24 h.`, alternates: { canonical: `/freelance/${cfg.slug}` } };
}

export default async function Page({ params }: Props) {
  const cfg = FREELANCE[(await params).service];
  if (!cfg) notFound();
  return (
    <>
      <Crumbs items={[{ name: "Freelance", path: "/freelance" }, { name: cfg.short, path: `/freelance/${cfg.slug}` }]} />
      <PageHero crumb={cfg.short} title={`${cfg.short} en Afrique francophone`} intro={`${cfg.mid} Choisissez votre pays ou votre ville.`} />
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PLACES.filter((x) => x.kind === "pays").map((c) => (
            <div key={c.slug}>
              <h2 className="text-lg font-medium text-ink"><Link href={`/freelance/${cfg.slug}/${c.slug}`} className="hover:underline">{cfg.short} {c.inName}</Link></h2>
              <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-slate-600">
                {PLACES.filter((x) => x.kind !== "pays" && x.countrySlug === c.slug).map((x) => <li key={x.slug}><Link href={`/freelance/${cfg.slug}/${x.slug}`} className="hover:underline">{x.name}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
