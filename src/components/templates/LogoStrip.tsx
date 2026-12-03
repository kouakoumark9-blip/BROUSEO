import Image from "next/image";

const LOGOS = [
  ["google-business-profile", "Google Business Profile", 260, 360],
  ["google-maps", "Google Maps", 360, 324],
  ["search-console", "Google Search Console", 360, 360],
  ["analytics", "Google Analytics", 360, 124],
  ["tag-manager", "Google Tag Manager", 360, 247],
  ["merchant-center", "Google Merchant Center", 360, 116],
  ["google-ads", "Google Ads", 289, 360],
  ["shopify", "Shopify", 360, 360],
  ["prestashop", "PrestaShop", 360, 309],
] as const;

export function LogoStrip() {
  return (
    <section aria-labelledby="tools" className="border-y border-slate-200 bg-white px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <h2 id="tools" className="text-center text-sm font-medium uppercase tracking-wider text-slate-500">Les outils et plateformes que je maîtrise</h2>
        <ul className="mt-8 grid grid-cols-3 items-center gap-x-6 gap-y-8 sm:grid-cols-5 lg:grid-cols-9">
          {LOGOS.map(([f, alt, w, h]) => (
            <li key={f} className="flex h-14 items-center justify-center">
              <Image src={`/logos/${f}.webp`} alt={alt} width={w} height={h} className="max-h-12 w-auto max-w-full object-contain" />
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-xs text-slate-400">Logos et marques appartenant à leurs propriétaires respectifs, cités à titre indicatif. Brou SEO n'est affilié à aucune de ces sociétés.</p>
      </div>
    </section>
  );
}
