import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceCityTemplate } from "@/components/templates/ServiceCityTemplate";
import { PLACES, getPlace, placeUrl } from "@/data/places";
import { LOCAL, localMeta } from "@/data/local-services";
import { LOCAL_SERVICE_SLUGS } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() { return LOCAL_SERVICE_SLUGS.flatMap((service) => PLACES.map((p) => ({ service, ville: p.slug }))); }

type Props = { params: Promise<{ service: string; ville: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service, ville } = await params;
  const cfg = LOCAL[service]; const p = getPlace(ville);
  if (!cfg || !p) return {};
  const { title, desc } = localMeta(cfg, p);
  const path = `/${service}/${p.slug}`;
  return { title: { absolute: title }, description: desc, alternates: { canonical: path, languages: { [p.hreflang]: path } }, openGraph: { title, description: desc, url: path, locale: p.hreflang.replace("-", "_") } };
}

export default async function Page({ params }: Props) {
  const { service, ville } = await params;
  const cfg = LOCAL[service]; const p = getPlace(ville);
  if (!cfg || !p) notFound();
  void placeUrl;
  return <ServiceCityTemplate cfg={cfg} p={p} />;
}
