import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { SERVICES } from "@/lib/site";

export function generateStaticParams() { return SERVICES.map((s) => ({ service: s.slug })); }

type Props = { params: Promise<{ service: string }> };
const find = (slug: string) => SERVICES.find((s) => s.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = find((await params).service);
  if (!s) return {};
  return { title: `${s.title.replace(/ \(.*\)/, "")} en Côte d'Ivoire`.slice(0, 50), description: `${s.short} SEO Afrique, agence basée à Abidjan. Devis gratuit.`.slice(0, 155), alternates: { canonical: `/${s.slug}` } };
}

export default async function ServicePage({ params }: Props) {
  const s = find((await params).service);
  if (!s) notFound();
  return (
    <section className="mx-auto max-w-4xl px-4 py-20">
      <h1 className="text-4xl font-extrabold text-brand-dark">{s.title}</h1>
      <p className="mt-4 text-lg text-slate-600">{s.short} Page détaillée du service : contenu complet à venir à l'étape suivante.</p>
      <Button href="/contact" className="mt-8">Devis gratuit</Button>
    </section>
  );
}
