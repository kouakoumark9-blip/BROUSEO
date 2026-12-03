import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlaceTemplate } from "@/components/templates/PlaceTemplate";
import { countryPlaces, getPlace, placeUrl } from "@/data/places";
import { placeMeta } from "@/lib/place-meta";

export function generateStaticParams() { return countryPlaces().map((p) => ({ pays: p.slug })); }

type Props = { params: Promise<{ pays: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPlace((await params).pays);
  if (!p || p.kind !== "pays") return {};
  return placeMeta(p, placeUrl(p));
}

export default async function CountryPage({ params }: Props) {
  const p = getPlace((await params).pays);
  if (!p || p.kind !== "pays") notFound();
  return <PlaceTemplate p={p} />;
}
