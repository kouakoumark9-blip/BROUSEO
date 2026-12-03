import Link from "next/link";
import type { ServicePage } from "@/data/services";
import { SectorTabs } from "./SectorTabs";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactForm } from "@/components/home/ContactForm";
import { SERVICES, SITE, whatsappLink } from "@/lib/site";


export function LandingTemplate({ p }: { p: ServicePage }) {
  const isHome = !p.slug;
  const url = isHome ? SITE.url : `${SITE.url}/${p.slug}`;
  const org = { "@type": "ProfessionalService", name: SITE.name, url: SITE.url, address: { "@type": "PostalAddress", addressLocality: "Abidjan", addressCountry: "CI" } };
  const ld = isHome ? [
    { "@context": "https://schema.org", ...org, description: p.metaDesc, telephone: SITE.phone, email: SITE.email, areaServed: ["Côte d'Ivoire", "Afrique de l'Ouest"] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ] : [
    { "@context": "https://schema.org", "@type": "Service", name: p.tag, description: p.metaDesc, url, areaServed: ["Côte d'Ivoire", "Afrique de l'Ouest"], provider: { "@type": "ProfessionalService", name: SITE.name, url: SITE.url, address: { "@type": "PostalAddress", addressLocality: "Abidjan", addressCountry: "CI" } } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Accueil", item: SITE.url }, { "@type": "ListItem", position: 2, name: p.tag, item: url }] },
  ];
  return (
    <>
      <JsonLd data={ld} />
      {!isHome && (
        <nav aria-label="Fil d'Ariane" className="mx-auto max-w-7xl px-4 pt-6 text-sm text-slate-500">
          <Link href="/" className="hover:text-brand">Accueil</Link> <span aria-hidden>›</span> <span>{p.tag}</span>
        </nav>
      )}

      {/* Hero : texte à gauche, visuel à droite */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 pt-10 pb-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <p className="inline-block rounded-md bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-700">Consultant SEO freelance · Abidjan</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">{p.h1}</h1>
          <p className="mt-5 text-lg text-slate-600">{p.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-lg bg-orange-500 px-7 py-3.5 font-semibold text-white hover:bg-orange-400">{p.cta}</Link>
            <a href={whatsappLink(`Bonjour Brou SEO, je souhaite un devis pour : ${p.tag}.`)} className="rounded-lg border border-slate-300 px-7 py-3.5 font-semibold text-slate-800 hover:border-brand hover:text-brand">WhatsApp</a>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
            {["Devis gratuit", "Réponse sous 24 h", "Paiement Mobile Money"].map((t) => (<li key={t} className="flex items-center gap-1.5"><Icon name="check" className="w-4 h-4 text-growth" />{t}</li>))}
          </ul>
        </div>
        <div className="overflow-hidden rounded-2xl shadow-xl ring-1 ring-slate-200">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero-maps.webp" alt="Fiche Google Maps d'un café avec avis, itinéraire et réservation" width={1672} height={941} className="h-full w-full min-h-[20rem] object-cover object-center" fetchPriority="high" />
        </div>
      </section>

      {/* Ce que je mets en place */}
      <section className="bg-slate-50 px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-3xl text-3xl font-bold text-slate-900 sm:text-4xl">Ce que je mets en place pour vous</h2>
          <p className="mt-3 max-w-2xl text-slate-600">Des actions concrètes pour que votre entreprise apparaisse au bon moment, là où vos clients cherchent.</p>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {p.features.map((f, i) => (
              <li key={f.title} className="overflow-hidden rounded-xl border border-slate-200 border-l-4 border-l-brand bg-white">
                {f.img && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={f.img.src} alt={f.img.alt} width={1672} height={941} loading="lazy" className="aspect-video w-full object-cover" />
                )}
                <div className="p-6">
                  <span className="text-sm font-bold text-orange-500">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-1 text-xl font-semibold text-slate-900">{f.title}</h3>
                  <p className="mt-2 text-slate-600">{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section sombre à onglets + exemple de réussite */}
      <section className="bg-[#0a2540] px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <SectorTabs cards={p.benefits} ctaHref="/contact" />
          <h2 className="mt-20 text-3xl font-bold text-white sm:text-4xl">Un exemple de ce que vous pouvez viser</h2>
          <figure className="mt-10 max-w-4xl border-l-4 border-orange-400 pl-6">
            <div>
              <p className="inline-block rounded-full bg-orange-400 px-4 py-1 text-sm font-semibold text-slate-900">{p.result.stat}</p>
              <blockquote className="mt-4 text-2xl font-semibold leading-snug text-white sm:text-3xl">« {p.result.quote} »</blockquote>
              <figcaption className="mt-4 text-slate-300">{p.result.author}</figcaption>
            </div>
          </figure>
          <p className="mt-10 text-sm text-slate-400">Les résultats sont propres à chaque client et peuvent varier.</p>
        </div>
      </section>

      {isHome && (
        <section id="services" className="mx-auto max-w-7xl px-4 py-16">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Mes services</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <Link key={s.slug} href={`/${s.slug}`} className="rounded-xl border border-slate-200 bg-white p-7 transition hover:border-brand hover:shadow-lg">
                <Icon name={s.icon} className="w-9 h-9 text-brand" />
                <h3 className="mt-4 text-xl font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-slate-600">{s.short}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Insights */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 md:grid-cols-2">
        <div className="rounded-xl bg-white p-6 shadow-xl ring-1 ring-slate-100">
          <p className="text-sm text-slate-500">Performances · 30 derniers jours</p>
          <svg viewBox="0 0 300 90" className="mt-3 w-full" aria-hidden="true"><path d="M0 70 C40 50 60 75 100 45 S160 60 200 40 S260 55 300 8 V90 H0Z" fill="#DBEAFE" /><path d="M0 70 C40 50 60 75 100 45 S160 60 200 40 S260 55 300 8" fill="none" stroke="#2563EB" strokeWidth="3" /></svg>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {p.insights.stats.map((s) => (<div key={s.l} className="rounded-xl border p-4"><p className="text-2xl font-bold text-slate-900">{s.v}</p><p className="text-xs text-slate-500">{s.l}</p></div>))}
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">{p.insights.title}</h2>
          <p className="mt-5 text-lg text-slate-600">{p.insights.text}</p>
        </div>
      </section>

      {/* 3 étapes */}
      <section className="bg-slate-50 px-4 py-20">
        <div className="mx-auto max-w-5xl">
        <h2 className="max-w-3xl text-3xl font-bold text-slate-900 sm:text-4xl">Comment on travaille ensemble</h2>
        <p className="mt-3 max-w-xl text-slate-600">Un accompagnement clair, de la première discussion aux premiers résultats.</p>
        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {p.steps.map((s, i) => (
            <li key={s.title}>
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand text-xl font-bold text-white">{i + 1}</span>
              <h3 className="mt-4 text-xl font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-slate-600">{s.text}</p>
            </li>
          ))}
        </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-20">
        <h2 className="mx-auto max-w-3xl text-3xl font-bold text-slate-900 sm:text-4xl">Questions fréquentes</h2>
        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {p.faq.map((f) => (
            <details key={f.q} className="group rounded-xl border border-slate-200 bg-white px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-slate-900">{f.q}<span className="text-2xl text-slate-500 transition group-open:rotate-45">+</span></summary>
              <p className="mt-3 text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA + formulaire */}
      <section className="bg-brand px-4 py-16 text-white">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold">Parlons de votre projet</h2>
            <p className="mt-4 text-blue-100">Devis gratuit sous 24 h. Basé à Abidjan, j'interviens dans toute la Côte d'Ivoire et en Afrique de l'Ouest.</p>
            <a href={whatsappLink(`Bonjour Brou SEO, je souhaite un devis pour : ${p.tag}.`)} className="mt-6 inline-block rounded-lg bg-[#25D366] px-6 py-3 font-semibold text-white">Écrire sur WhatsApp</a>
          </div>
          <div className="text-slate-900"><ContactForm /></div>
        </div>
      </section>
    </>
  );
}
