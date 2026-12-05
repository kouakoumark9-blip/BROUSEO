import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SERVICE_INFO } from "@/data/service-info";
import { SERVICES } from "@/lib/site";

const LOGO: Record<string, [string, string, number, number]> = {
  "google-business-profile": ["google-business-profile", "Google Business Profile", 260, 360],
  "google-search-console": ["search-console", "Google Search Console", 360, 360],
  "google-merchant-center": ["merchant-center", "Google Merchant Center", 360, 116],
  "google-ads": ["google-ads", "Google Ads", 289, 360],
  "creation-site-prestashop": ["prestashop", "PrestaShop", 360, 309],
  "creation-boutique-shopify": ["shopify", "Shopify", 360, 360],
  "google-analytics": ["analytics", "Google Analytics", 360, 124],
};

export function ServiceMark({ slug, size = 84 }: { slug: string; size?: number }) {
  const l = LOGO[slug];
  const icon = SERVICES.find((s) => s.slug === slug)?.icon ?? "check";
  return (
    <span className="flex shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-3" style={{ width: size, height: size }}>
      {l
        ? <Image src={`/logos/${l[0]}.webp`} alt="" aria-hidden width={l[2]} height={l[3]} className="max-h-full w-auto max-w-full object-contain" />
        : <Icon name={icon} className="h-10 w-10 text-ink" />}
    </span>
  );
}

/** Carte de service entièrement cliquable : logo, titre, description et éléments clés. */
export function ServiceCard({ slug, title, text, href }: { slug: string; title: string; text: string; href: string }) {
  const info = SERVICE_INFO[slug];
  return (
    <li>
      <Link href={href} className="group flex h-full flex-col items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-ink hover:shadow-lg">
        <ServiceMark slug={slug} size={84} />
        <span className="block w-full min-w-0">
          <span className="block text-xl font-medium text-ink group-hover:underline">{title}</span>
          <span className="mt-2 block text-slate-600">{text}</span>
          {info && (
            <span className="mt-3 block text-sm text-slate-700">
              <span className="font-medium text-ink">Inclus : </span>{info.livrables.slice(0, 3).join(" · ")}
              <span className="mt-1 block"><span className="font-medium text-ink">Délai : </span>{info.delai.split(".")[0]}.</span>
            </span>
          )}
          <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-ink">Voir le détail <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" /></span>
        </span>
      </Link>
    </li>
  );
}
