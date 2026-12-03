import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE } from "@/lib/site";

export function PageHero({ title, intro, crumb }: { title: string; intro?: string; crumb: string }) {
  return (
    <section className="bg-sand px-4 py-14 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <nav aria-label="Fil d'Ariane" className="mb-6 text-sm text-slate-600">
          <Link href="/" className="hover:underline">Accueil</Link> <span aria-hidden>›</span> <span>{crumb}</span>
        </nav>
        <h1 className="max-w-4xl text-4xl font-normal leading-[1.1] text-ink sm:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg text-slate-700">{intro}</p>}
      </div>
    </section>
  );
}

export function Crumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ name: "Accueil", path: "" }, ...items].map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${SITE.url}${c.path}` })) }} />
  );
}

export const PROSE = "[&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:text-ink [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-medium [&_p]:mt-4 [&_p]:leading-relaxed [&_p]:text-slate-700 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ul]:text-slate-700 [&_a]:underline";
