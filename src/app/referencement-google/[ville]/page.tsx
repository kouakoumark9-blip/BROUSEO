import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlaceTemplate } from "@/components/templates/PlaceTemplate";
import { cityPlaces, getPlace, placeUrl } from "@/data/places";
import { placeMeta } from "@/lib/place-meta";

export function generateStaticParams() { return cityPlaces().map((p) => ({ ville: p.slug })); }

type Props = { params: Promise<{ ville: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPlace((await params).ville);
  if (!p || p.kind === "pays") return {};
  return placeMeta(p, placeUrl(p));
}

export default async function CityPage({ params }: Props) {
  const p = getPlace((await params).ville);
  if (!p || p.kind === "pays") notFound();
  return <PlaceTemplate p={p} />;
}
