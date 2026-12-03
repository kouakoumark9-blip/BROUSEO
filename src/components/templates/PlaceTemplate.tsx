import Link from "next/link";
import type { Place } from "@/data/places/types";
import { getPlace, placeUrl, PLACES } from "@/data/places";
import { SERVICES, SITE, whatsappLink } from "@/lib/site";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactForm } from "@/components/home/ContactForm";

const PASTEL = ["bg-sky-200", "bg-amber-200", "bg-emerald-200", "bg-rose-200"];

export function PlaceTemplate({ p }: { p: Place }) {
  const url = `${SITE.url}${placeUrl(p)}`;
  const country = PLACES.find((x) => x.kind === "pays" && x.slug === p.countrySlug);
  const parent = p.parent ? getPlace(p.parent) : undefined;
  const crumbs = [
    { name: "Accueil", href: "/" },
    ...(p.kind === "pays" ? [] : [{ name: p.countryName, href: country ? placeUrl(country) : undefined }]),
    ...(parent ? [{ name: parent.name, href: placeUrl(parent) }] : []),
    { name: p.name, href: undefined as string | undefined },
  ];
  const nearby = p.nearby.map(getPlace).filter((x): x is Place => !!x);
  const districtLinks = (name: string) => PLACES.find((x) => x.parent === p.slug && x.name === name);
  const msg = `Bonjour Brou SEO, je souhaite un devis pour le référencement Google ${p.inName}.`;

  const ld = [
    { "@context": "https://schema.org", "@type": "ProfessionalService", name: `${SITE.name} - Consultant SEO ${p.inName}`, url, description: p.intro[0], telephone: SITE.phone, email: SITE.email,
      areaServed: { "@type": p.kind === "pays" ? "Country" : "City", name: p.name }, address: { "@type": "PostalAddress", addressLocality: "Abidjan", addressCountry: "CI" } },
    { "@context": "https://schema.org", "@type": "Service", serviceType: "Référencement Google (SEO)", name: `Référencement Google ${p.inName}`, url, areaServed: p.name, provider: { "@type": "ProfessionalService", name: SITE.name, url: SITE.url } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.href ? `${SITE.url}${c.href}` : url })) },
  ];

  return (
    <>
      <JsonLd data={ld} />
      <nav aria-label="Fil d'Ariane" className="mx-auto max-w-7xl px-4 pt-6 text-sm text-slate-500">
        <ol className="flex flex-wrap items-center gap-2">
          {crumbs.map((c, i) => (
            <li key={c.name} className="flex items-center gap-2">
              {c.href ? <Link href={c.href} className="hover:text-brand">{c.name}</Link> : <span aria-current={i === crumbs.length - 1 ? "page" : undefined}>{c.name}</span>}
              {i < crumbs.length - 1 && <span aria-hidden>›</span>}
            </li>
          ))}
        </ol>
      </nav>

      {/* Hero centré (même style que Google Business Profile) */}
      <section className="px-4 pt-10 pb-12 text-center">
        <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-6xl">Consultant SEO et référencement Google {p.inName}</h1>
        <div className="mx-auto mt-6 max-w-3xl space-y-4 text-lg text-slate-600">
          {p.intro.map((t) => <p key={t.slice(0, 30)}>{t}</p>)}
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="rounded-full bg-blue-600 px-8 py-3.5 font-semibold text-white hover:bg-blue-500">Demander un devis gratuit</Link>
          <a href={whatsappLink(msg)} className="rounded-full bg-[#25D366] px-8 py-3.5 font-semibold text-white">WhatsApp</a>
        </div>
        <div className="mx-auto mt-12 max-w-6xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand via-blue-600 to-emerald-500 p-8 sm:p-14">
          <div className="mx-auto max-w-sm rounded-3xl bg-white p-5 text-left shadow-2xl">
            <p className="font-semibold">Votre entreprise · {p.name}</p>
            <p className="mt-1 flex items-center gap-1 text-sm text-slate-600">4,8 <span className="flex text-amber-500">{[0, 1, 2, 3, 4].map((i) => <Icon key={i} name="star" className="w-4 h-4" />)}</span> avis clients</p>
            <div className="mt-4 flex gap-2 text-xs font-medium">
              <span className="rounded-full bg-brand px-3 py-1.5 text-white">Itinéraire</span>
              <span className="rounded-full bg-sky-100 px-3 py-1.5 text-brand">Appeler</span>
              <span className="rounded-full bg-emerald-100 px-3 py-1.5 text-emerald-800">WhatsApp</span>
            </div>
            <div className="mt-4 rounded-xl bg-slate-50 p-3 text-sm text-slate-600">Illustration : fiche Google Maps type {p.inName}.</div>
          </div>
        </div>
      </section>

      {/* 6 services */}
      <section className="px-4 py-16">
        <h2 className="mx-auto max-w-4xl text-center text-3xl font-bold text-slate-900 sm:text-5xl">Mes 6 services {p.inName}</h2>
        <ul className="mx-auto mt-10 flex max-w-7xl snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 lg:grid lg:snap-none lg:grid-cols-3 lg:overflow-visible">
          {SERVICES.map((s, i) => (
            <li key={s.slug} className={`${PASTEL[i % 4]} min-w-[85%] snap-center rounded-[2rem] p-8 sm:min-w-[60%] lg:min-w-0`}>
              <Icon name={s.icon} className="w-8 h-8 text-slate-900" />
              <h3 className="mt-3 text-2xl font-semibold text-slate-900"><Link href={`/${s.slug}`} className="hover:underline">{s.title.replace(/ \(.*\)/, "")}</Link></h3>
              <p className="mt-2 text-slate-800">{p.services[i]}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Pourquoi local */}
      <section className="bg-[#202124] px-4 py-16 text-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold sm:text-4xl">Pourquoi le référencement local {p.inName}</h2>
          <p className="mx-auto mt-6 max-w-3xl text-slate-300">{p.economy}</p>
          <p className="mx-auto mt-4 max-w-3xl text-slate-300">{p.searchHabits}</p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {p.figures.map((f) => (<li key={f.l} className="rounded-2xl bg-white/10 p-5 text-center"><p className="text-2xl font-bold text-emerald-300">{f.v}</p><p className="mt-1 text-sm text-slate-300">{f.l}</p></li>))}
          </ul>
          <div className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 md:grid md:snap-none md:grid-cols-3 md:overflow-visible">
            {p.whyLocal.map((w, i) => (
              <article key={w.title} className={`${["bg-sky-200", "bg-amber-200", "bg-emerald-200"][i % 3]} min-w-[85%] snap-center rounded-[2rem] p-8 text-slate-900 md:min-w-0`}>
                <h3 className="text-xl font-semibold">{w.title}</h3>
                <p className="mt-2 text-slate-800">{w.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Secteurs */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Les secteurs que j'accompagne {p.inName}</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {p.sectors.map((s) => (<li key={s.name} className="rounded-2xl border border-slate-200 p-5"><h3 className="font-semibold text-slate-900">{s.name}</h3><p className="mt-1 text-slate-600">{s.text}</p></li>))}
        </ul>
      </section>

      {/* Quartiers / villes */}
      <section className="bg-slate-50 px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">{p.districtsTitle}</h2>
          <p className="mt-4 max-w-3xl text-slate-600">{p.districtsText}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {p.districts.map((d) => {
              const link = districtLinks(d) ?? PLACES.find((x) => x.name === d && x.kind !== "pays");
              return <li key={d}>{link ? <Link href={placeUrl(link)} className="inline-block rounded-full bg-white px-4 py-2 text-sm shadow-sm ring-1 ring-slate-200 hover:text-brand">{d}</Link> : <span className="inline-block rounded-full bg-white px-4 py-2 text-sm shadow-sm ring-1 ring-slate-200">{d}</span>}</li>;
            })}
          </ul>
        </div>
      </section>

      {/* Étude de cas */}
      <section className="mx-auto max-w-4xl px-4 py-16">
        <p className="inline-block rounded-full bg-amber-200 px-3 py-1 text-xs font-semibold text-amber-900">Exemple illustratif</p>
        <h2 className="mt-3 text-3xl font-bold text-slate-900">{p.caseStudy.title}</h2>
        <p className="mt-4 text-slate-600">{p.caseStudy.context}</p>
        <ul className="mt-5 space-y-2">
          {p.caseStudy.actions.map((a) => (<li key={a} className="flex gap-3 text-slate-700"><span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100 text-growth"><Icon name="check" className="w-4 h-4" /></span>{a}</li>))}
        </ul>
        <p className="mt-5 rounded-2xl bg-sky-50 p-5 text-slate-800">{p.caseStudy.goal}</p>
      </section>

      {/* Témoignage (uniquement s'il est réel) */}
      {p.testimonial && (
        <section className="bg-slate-50 px-4 py-14">
          <figure className="mx-auto max-w-3xl text-center">
            <blockquote className="text-2xl font-semibold text-slate-900">« {p.testimonial.quote} »</blockquote>
            <figcaption className="mt-4 text-slate-600">{p.testimonial.author}, {p.testimonial.role}</figcaption>
          </figure>
        </section>
      )}

      {/* FAQ */}
      <section className="px-4 py-16">
        <h2 className="text-center text-3xl font-bold text-slate-900 sm:text-4xl">Questions fréquentes {p.inName}</h2>
        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {p.faq.map((f) => (
            <details key={f.q} className="group rounded-3xl border border-slate-200 bg-white px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-slate-900">{f.q}<span className="text-2xl text-slate-500 transition group-open:rotate-45">+</span></summary>
              <p className="mt-3 text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Devis */}
      <section className="bg-brand px-4 py-16 text-white">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold">Demandez votre devis gratuit {p.inName}</h2>
            <p className="mt-4 text-blue-100">Réponse sous 24 h, audit de visibilité offert et sans engagement.</p>
            <a href={whatsappLink(msg)} className="mt-6 inline-block rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white">Écrire sur WhatsApp</a>
          </div>
          <div className="text-slate-900"><ContactForm /></div>
        </div>
      </section>

      {/* Maillage interne */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          {nearby.length > 0 && (
            <div><h2 className="font-semibold text-slate-900">Autres zones proches</h2><ul className="mt-3 space-y-2 text-sm">{nearby.map((n) => (<li key={n.slug}><Link href={placeUrl(n)} className="text-brand hover:underline">SEO {n.inName}</Link></li>))}</ul></div>
          )}
          <div><h2 className="font-semibold text-slate-900">Mes services</h2><ul className="mt-3 space-y-2 text-sm">{SERVICES.map((s) => (<li key={s.slug}><Link href={`/${s.slug}`} className="text-brand hover:underline">{s.title.replace(/ \(.*\)/, "")}</Link></li>))}</ul></div>
          <div><h2 className="font-semibold text-slate-900">Ressources</h2><ul className="mt-3 space-y-2 text-sm"><li><Link href="/blog" className="text-brand hover:underline">Le blog SEO</Link></li><li><Link href="/tarifs" className="text-brand hover:underline">Tarifs</Link></li><li><Link href="/realisations" className="text-brand hover:underline">Réalisations</Link></li></ul></div>
        </div>
      </section>
    </>
  );
}
