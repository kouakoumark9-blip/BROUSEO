import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FreelanceTemplate } from "@/components/templates/FreelanceTemplate";
import { PLACES, getPlace } from "@/data/places";
import { FREELANCE, FREELANCE_SLUGS, freelanceMeta } from "@/data/freelance";

export const dynamicParams = false;
export function generateStaticParams() { return FREELANCE_SLUGS.flatMap((service) => PLACES.map((p) => ({ service, ville: p.slug }))); }

type Props = { params: Promise<{ service: string; ville: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service, ville } = await params;
  const cfg = FREELANCE[service]; const p = getPlace(ville);
  if (!cfg || !p) return {};
  const { title, desc } = freelanceMeta(cfg, p);
  const path = `/freelance/${service}/${p.slug}`;
  return { title: { absolute: title }, description: desc, alternates: { canonical: path, languages: { [p.hreflang]: path } }, openGraph: { title, description: desc, url: path, locale: p.hreflang.replace("-", "_") } };
}

export default async function Page({ params }: Props) {
  const { service, ville } = await params;
  const cfg = FREELANCE[service]; const p = getPlace(ville);
  if (!cfg || !p) notFound();
  return <FreelanceTemplate cfg={cfg} p={p} />;
}
