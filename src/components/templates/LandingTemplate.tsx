import Link from "next/link";
import type { ServicePage } from "@/data/services";
import { SectorTabs } from "./SectorTabs";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactForm } from "@/components/home/ContactForm";
import { SERVICES, SITE, whatsappLink } from "@/lib/site";

const PASTEL = ["bg-sky-200", "bg-amber-200", "bg-emerald-200", "bg-rose-200"];
const BADGE = ["rounded-full", "rounded-2xl", "rounded-xl"];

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

      {/* Hero centré */}
      <section className="px-4 pt-10 pb-12 text-center">
        <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-6xl">{p.h1}</h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-600">{p.intro}</p>
        <Link href="/contact" className="mt-8 inline-block rounded-full bg-blue-600 px-8 py-3.5 font-semibold text-white hover:bg-blue-500">{p.cta}</Link>
        <div className="mx-auto mt-12 max-w-6xl overflow-hidden rounded-[2.5rem]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero-maps.webp" alt="Fiche Google Maps d'un café avec avis, itinéraire et réservation" width={1672} height={941} className="h-auto w-full min-h-[22rem] object-cover object-center sm:min-h-0" fetchPriority="high" />
        </div>
      </section>

      {/* Carrousel pastel */}
      <section className="py-16">
        <h2 className="mx-auto max-w-4xl px-4 text-center text-3xl font-bold text-slate-900 sm:text-5xl">Communiquez facilement avec vos clients</h2>
        <p className="mx-auto mt-4 max-w-2xl px-4 text-center text-slate-600">Soyez visible quand des personnes s'intéressent à une entreprise comme la vôtre sur Google.</p>
        <ul className="mx-auto mt-10 flex max-w-7xl snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4">
          {p.features.map((f, i) => (
            <li key={f.title} className={`${PASTEL[i % 4]} min-w-[85%] snap-center rounded-[2rem] p-8 sm:min-w-[60%] lg:min-w-[48%]`}>
              <h3 className="text-2xl font-semibold text-slate-900">{f.title}</h3>
              <p className="mt-3 max-w-md text-slate-800">{f.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Faites découvrir ce que vous vendez */}
      <section className="px-4 py-16">
        <h2 className="mx-auto max-w-4xl text-center text-3xl font-bold text-slate-900 sm:text-5xl">Faites découvrir ce que vous vendez</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-slate-600">Produits, prix et services visibles directement sur Google : vos clients choisissent avant même de vous appeler, puis commandent en un clic sur WhatsApp.</p>
        <div className="mx-auto mt-10 max-w-6xl overflow-hidden rounded-[2.5rem]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/produits-maps.webp" alt="Fiche Google d'une boutique de pagnes wax avec produits, prix, services et bouton Commander sur WhatsApp" width={1672} height={941} loading="lazy" className="h-auto w-full min-h-[22rem] object-cover object-center sm:min-h-0" />
        </div>
      </section>

      {/* Section sombre à onglets + exemple de réussite */}
      <section className="bg-[#202124] px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <SectorTabs cards={p.benefits} ctaHref="/contact" />
          <h2 className="mt-20 text-center text-3xl font-bold text-white sm:text-4xl">Des exemples de réussite</h2>
          <figure className="mx-auto mt-10 grid max-w-6xl items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <p className="inline-block rounded-full bg-emerald-300 px-4 py-1 text-sm font-semibold text-slate-900">{p.result.stat}</p>
              <blockquote className="mt-4 text-2xl font-semibold leading-snug text-white sm:text-3xl">« {p.result.quote} »</blockquote>
              <figcaption className="mt-4 text-slate-300">{p.result.author}</figcaption>
            </div>
          </figure>
          <p className="mt-10 text-sm text-slate-400">Les résultats sont propres à chaque client et peuvent varier.</p>
        </div>
      </section>

      {isHome && (
        <section id="services" className="mx-auto max-w-7xl px-4 py-16">
          <h2 className="text-center text-3xl font-bold text-slate-900 sm:text-5xl">Mes services</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <Link key={s.slug} href={`/${s.slug}`} className="rounded-3xl bg-slate-50 p-7 transition hover:-translate-y-1 hover:shadow-lg">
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
        <div className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-slate-100">
          <p className="text-sm text-slate-500">Performances · 30 derniers jours</p>
          <svg viewBox="0 0 300 90" className="mt-3 w-full" aria-hidden="true"><path d="M0 70 C40 50 60 75 100 45 S160 60 200 40 S260 55 300 8 V90 H0Z" fill="#DBEAFE" /><path d="M0 70 C40 50 60 75 100 45 S160 60 200 40 S260 55 300 8" fill="none" stroke="#2563EB" strokeWidth="3" /></svg>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {p.insights.stats.map((s) => (<div key={s.l} className="rounded-xl border p-4"><p className="text-2xl font-bold text-slate-900">{s.v}</p><p className="text-xs text-slate-500">{s.l}</p></div>))}
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-bold leading-tight text-slate-900 sm:text-5xl">{p.insights.title}</h2>
          <p className="mt-5 text-lg text-slate-600">{p.insights.text}</p>
        </div>
      </section>

      {/* 3 étapes */}
      <section className="bg-slate-50 px-4 py-20 text-center">
        <h2 className="mx-auto max-w-3xl text-3xl font-bold text-slate-900 sm:text-5xl">En trois étapes simples</h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-600">Un accompagnement clair, de la première discussion aux premiers résultats.</p>
        <Link href="/contact" className="mt-6 inline-block rounded-full bg-blue-600 px-8 py-3.5 font-semibold text-white hover:bg-blue-500">{p.cta}</Link>
        <ol className="mx-auto mt-14 grid max-w-5xl gap-10 md:grid-cols-3">
          {p.steps.map((s, i) => (
            <li key={s.title}>
              <span className={`mx-auto flex h-24 w-24 items-center justify-center bg-emerald-500 text-4xl text-white ${BADGE[i]}`}>{i + 1}</span>
              <h3 className="mt-5 text-2xl font-medium text-slate-900">{s.title}</h3>
              <p className="mt-2 text-slate-600">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <section className="px-4 py-20">
        <h2 className="text-center text-3xl font-bold text-slate-900 sm:text-5xl">Questions fréquentes</h2>
        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {p.faq.map((f) => (
            <details key={f.q} className="group rounded-3xl border border-slate-200 bg-white px-6 py-5">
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
            <a href={whatsappLink(`Bonjour Brou SEO, je souhaite un devis pour : ${p.tag}.`)} className="mt-6 inline-block rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white">Écrire sur WhatsApp</a>
          </div>
          <div className="text-slate-900"><ContactForm /></div>
        </div>
      </section>
    </>
  );
}
