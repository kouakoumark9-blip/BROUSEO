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

export function Faq({ title = "Questions fréquentes", items }: { title?: string; items: [string, string][] }) {
  return (
    <section className="px-4 py-16" aria-label={title}>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
      <h2 className="mx-auto max-w-3xl text-3xl font-normal text-ink sm:text-4xl">{title}</h2>
      <div className="mx-auto mt-8 max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
        {items.map(([q, a]) => (
          <details key={q} className="py-5"><summary className="cursor-pointer text-lg font-medium text-ink">{q}</summary><p className="mt-3 text-slate-600">{a}</p></details>
        ))}
      </div>
    </section>
  );
}

export function Steps({ title, items, intro }: { title: string; intro?: string; items: [string, string][] }) {
  return (
    <section className="bg-white px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-3xl font-normal text-ink sm:text-4xl">{title}</h2>
        {intro && <p className="mt-4 text-lg leading-relaxed text-slate-700">{intro}</p>}
        <ol className="mt-8 space-y-6">
          {items.map(([t, d], i) => (
            <li key={t} className="flex gap-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-medium text-white">{i + 1}</span>
              <div><h3 className="text-xl font-medium text-ink">{t}</h3><p className="mt-1 text-slate-700">{d}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
