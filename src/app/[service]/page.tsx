import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingTemplate } from "@/components/templates/LandingTemplate";
import { SERVICE_PAGES } from "@/data/services";

export function generateStaticParams() { return Object.keys(SERVICE_PAGES).map((service) => ({ service })); }

type Props = { params: Promise<{ service: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = SERVICE_PAGES[(await params).service];
  if (!p) return {};
  return { title: { absolute: `${p.metaTitle} | Brou SEO` }, description: p.metaDesc, alternates: { canonical: `/${p.slug}` }, openGraph: { title: p.metaTitle, description: p.metaDesc, url: `/${p.slug}` } };
}

export default async function ServicePage({ params }: Props) {
  const p = SERVICE_PAGES[(await params).service];
  if (!p) notFound();
  return <LandingTemplate p={p} />;
}
