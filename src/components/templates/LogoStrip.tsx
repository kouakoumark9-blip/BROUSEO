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
    <section aria-labelledby="tools" className="border-y border-slate-200 bg-white px-4 py-16">
      <div className="mx-auto max-w-7xl">
        <h2 id="tools" className="text-center text-sm font-medium uppercase tracking-wider text-slate-500">Les outils et plateformes que je maîtrise</h2>
        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-10">
          {LOGOS.map(([f, alt, w, h]) => (
            <li key={f} className="flex h-24 w-36 items-center justify-center sm:w-44">
              <Image src={`/logos/${f}.webp`} alt={alt} width={w} height={h} className="max-h-24 w-auto max-w-full object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
