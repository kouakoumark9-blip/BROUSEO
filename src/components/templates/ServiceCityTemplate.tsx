import Link from "next/link";
import { EnBref } from "@/components/seo/EnBref";
import { JsonLd } from "@/components/seo/JsonLd";
import { Icon } from "@/components/ui/Icon";
import { ContactForm } from "@/components/home/ContactForm";
import { PILL_DARK, PILL_LINE } from "@/components/ui/pills";
import { SERVICE_PAGES } from "@/data/services";
import { getPlace, placeUrl, PLACES } from "@/data/places";
import type { Place } from "@/data/places/types";
import { LOCAL, whereOf, type LocalCfg } from "@/data/local-services";
import { LOCAL_SERVICE_SLUGS, SITE, whatsappLink } from "@/lib/site";

const CARD = ["bg-white shadow-2xl shadow-slate-300/60", "bg-sand", "bg-sage", "bg-ink text-white"];
const ICONS = ["search", "globe", "chart", "check"];

export function ServiceCityTemplate({ cfg, p }: { cfg: LocalCfg; p: Place }) {
  const sp = SERVICE_PAGES[cfg.slug];
  const path = `/${cfg.slug}/${p.slug}`;
  const url = `${SITE.url}${path}`;
  const country = PLACES.find((x) => x.kind === "pays" && x.slug === p.countrySlug);
  const nearby = p.nearby.map(getPlace).filter((x): x is Place => !!x);
  const k = LOCAL_SERVICE_SLUGS.indexOf(cfg.slug as (typeof LOCAL_SERVICE_SLUGS)[number]);
  const rot = <T,>(a: T[], n: number) => (a.length ? Array.from({ length: Math.min(n, a.length) }, (_, i) => a[(k + i) % a.length]) : []);
  const faq = [...cfg.extraFaq(p), ...sp.faq.slice(0, 1), ...rot(p.faq, 3)];
  const sectors = p.sectors.length ? [...p.sectors.slice(k % p.sectors.length), ...p.sectors.slice(0, k % p.sectors.length)].slice(0, 6) : [];
  const crumbs = [
    { name: "Accueil", href: "/" },
    { name: sp.tag, href: `/${cfg.slug}` },
    ...(p.kind === "pays" ? [] : [{ name: p.countryName, href: country ? `/${cfg.slug}/${country.slug}` : undefined }]),
    { name: p.name, href: undefined as string | undefined },
  ];
  const ld = [
    { "@context": "https://schema.org", "@type": "Service", name: `${sp.tag} ${p.inName}`, serviceType: sp.tag, description: sp.metaDesc, url, areaServed: { "@type": p.kind === "pays" ? "Country" : "City", name: p.name }, provider: { "@type": "ProfessionalService", name: SITE.name, url: SITE.url, address: { "@type": "PostalAddress", addressLocality: "Abidjan", addressCountry: "CI" } } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.href ? `${SITE.url}${c.href}` : url })) },
  ];
  const others = LOCAL_SERVICE_SLUGS.filter((s) => s !== cfg.slug);

  return (
    <>
      <JsonLd data={ld} />
      <section className="bg-sand">
        <div className="grid lg:grid-cols-2">
          <div className="flex flex-col justify-center px-4 py-10 lg:py-24 lg:pr-14 lg:pl-10 xl:pl-16 2xl:pl-24">
            <nav aria-label="Fil d'Ariane" className="mb-6 text-sm text-slate-600">
              <ol className="flex flex-wrap items-center gap-2">
                {crumbs.map((c, i) => (
                  <li key={c.name + i} className="flex items-center gap-2">
                    {c.href ? <Link href={c.href} className="hover:underline">{c.name}</Link> : <span aria-current="page">{c.name}</span>}
                    {i < crumbs.length - 1 && <span aria-hidden>›</span>}
                  </li>
                ))}
              </ol>
            </nav>
            <h1 className="text-4xl font-normal leading-[1.08] text-ink sm:text-5xl">{cfg.h1(p)}</h1>
            <div className="mt-6 max-w-xl space-y-4 text-lg text-slate-700">{cfg.lead(p).map((t) => <p key={t.slice(0, 30)}>{t}</p>)}</div>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className={PILL_DARK}>{sp.cta}</Link>
              <a href={whatsappLink(cfg.msg(p))} className={PILL_LINE}>WhatsApp</a>
            </div>
          </div>
          <div className="relative order-first min-h-[15rem] sm:min-h-[22rem] lg:order-none lg:min-h-[34rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hero-maps.webp" alt={`${sp.tag} ${p.inName} : exemple de présence en ligne`} width={1672} height={941} className="absolute inset-0 h-full w-full object-cover object-center" fetchPriority="high" />
          </div>
        </div>
      </section>

      <EnBref items={cfg.enBref(p)} />

      <section className="mx-auto max-w-7xl px-4 py-20" aria-labelledby="contexte">
        <h2 id="contexte" className="max-w-4xl text-3xl font-normal leading-tight text-ink sm:text-5xl">{sp.tag} {p.inName} : le contexte local</h2>
        <p className="mt-8 max-w-4xl text-lg text-slate-700">{k < 2 ? p.economy : p.searchHabits}</p>
        <dl className="mt-10 grid gap-8 sm:grid-cols-3">
          {p.figures.map((f) => (<div key={f.l}><dt className="text-3xl font-light text-ink sm:text-4xl">{f.v}</dt><dd className="mt-2 text-sm text-slate-600">{f.l}</dd></div>))}
        </dl>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {rot(p.whyLocal, 2).map((w, i) => (<article key={w.title} className={`${["bg-sand", "bg-sage"][i % 2]} rounded-xl p-8`}><h3 className="text-xl font-medium text-ink">{w.title}</h3><p className="mt-3 text-slate-700">{w.text}</p></article>))}
        </div>
      </section>

      <section className="px-4 py-20">
        <h2 className="mx-auto max-w-4xl text-center text-3xl font-normal text-ink sm:text-5xl">Ce que je mets en place {p.inName}</h2>
        <ul className="mx-auto mt-14 grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {sp.features.map((f, i) => (
            <li key={f.title} className={`${CARD[i % 4]} rounded-xl p-8`}>
              <Icon name={ICONS[i % 4]} className="w-9 h-9" />
              <h3 className="mt-14 text-xl font-medium">{f.title}</h3>
              <p className={`mt-3 text-sm leading-relaxed ${i % 4 === 3 ? "text-slate-300" : "text-slate-700"}`}>{f.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {sectors.length > 0 && (
        <section className="bg-sand px-4 py-20">
          <div className="mx-auto max-w-7xl">
            <h2 className="max-w-3xl text-3xl font-normal text-ink sm:text-5xl">Pour quels métiers {p.inName} ?</h2>
            <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {sectors.map((s, i) => (
                <li key={s.name} className={`${["bg-white", "bg-sage", "bg-white"][i % 3]} rounded-xl p-7`}>
                  <h3 className="text-xl font-medium text-ink">{s.name}</h3>
                  <p className="mt-2 text-slate-700">{s.text}</p>
                </li>
              ))}
            </ul>
            {p.districts.length > 0 && p.kind !== "pays" && <p className="mt-8 max-w-3xl text-slate-700">Zones couvertes à {p.name} : {p.districts.join(", ")}. Je travaille aussi à distance pour toutes les zones de {p.countryName}.</p>}
          </div>
        </section>
      )}

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 lg:grid-cols-2">
        <div>
          <p className="inline-block rounded-full bg-sand px-4 py-1 text-xs font-medium text-ink">Exemple illustratif</p>
          <h2 className="mt-4 text-3xl font-normal leading-tight text-ink sm:text-4xl">{p.caseStudy.title}</h2>
          <p className="mt-5 text-lg text-slate-700">{p.caseStudy.context}</p>
          <p className="mt-6 rounded-xl bg-sage p-6 text-ink">{p.caseStudy.goal}</p>
        </div>
        <ul className="space-y-3 self-center">
          {p.caseStudy.actions.map((a) => (<li key={a} className="flex gap-3 border-b border-slate-200 pb-3 text-slate-800"><Icon name="check" className="mt-1 w-5 h-5 shrink-0" />{a}</li>))}
        </ul>
      </section>

      <section className="bg-sage px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-normal text-ink sm:text-4xl">Comment se déroule le projet {p.inName}</h2>
          <ol className="mt-8 space-y-6">
            {sp.steps.map((s, i) => (
              <li key={s.title} className="flex gap-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-white">{i + 1}</span>
                <div><h3 className="text-xl font-medium text-ink">{s.title}</h3><p className="mt-1 text-slate-800">{s.text}</p></div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-slate-800">Aucun résultat précis n'est garanti. Détails : <Link href={`/${cfg.slug}`} className="underline">{sp.tag}</Link>, les <Link href="/tarifs" className="underline">formules</Link> et le <Link href="/blog" className="underline">blog</Link>.</p>
        </div>
      </section>

      <section className="px-4 py-20">
        <h2 className="mx-auto max-w-3xl text-3xl font-normal text-ink sm:text-5xl">Questions fréquentes {p.inName}</h2>
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
          {faq.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium text-ink">{f.q}<span className="text-2xl font-light text-slate-500 transition group-open:rotate-45">+</span></summary>
              <p className="mt-3 text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-sand px-4 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div className="self-center">
            <h2 className="text-3xl font-normal leading-tight text-ink sm:text-5xl">Demandez votre devis {p.inName}</h2>
            <p className="mt-6 max-w-md text-lg text-slate-700">Réponse sous 24 h, devis détaillé adapté à votre projet.</p>
            <a href={whatsappLink(cfg.msg(p))} className={`${PILL_DARK} mt-8`}>Écrire sur WhatsApp</a>
          </div>
          <div><ContactForm /></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div><h2 className="text-lg font-medium text-ink">Autres services {p.inName}</h2><ul className="mt-4 space-y-2 text-sm">
            <li><Link href={placeUrl(p)} className="hover:underline">Référencement Google {p.inName}</Link></li>
            {others.map((s) => <li key={s}><Link href={`/${s}/${p.slug}`} className="hover:underline">{LOCAL[s].label} {p.inName}</Link></li>)}
          </ul></div>
          {nearby.length > 0 && <div><h2 className="text-lg font-medium text-ink">{cfg.label} dans d'autres zones</h2><ul className="mt-4 space-y-2 text-sm">{nearby.map((n) => <li key={n.slug}><Link href={`/${cfg.slug}/${n.slug}`} className="hover:underline">{cfg.label} {n.inName}</Link></li>)}</ul></div>}
          <div><h2 className="text-lg font-medium text-ink">Ressources</h2><ul className="mt-4 space-y-2 text-sm"><li><Link href={`/${cfg.slug}`} className="hover:underline">{sp.tag}</Link></li><li><Link href="/blog" className="hover:underline">Le blog SEO</Link></li><li><Link href="/tarifs" className="hover:underline">Tarifs</Link></li></ul></div>
        </div>
        <p className="sr-only">{whereOf(p)}</p>
      </section>
    </>
  );
}
