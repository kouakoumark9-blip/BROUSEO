import Link from "next/link";
import { EnBref } from "@/components/seo/EnBref";
import { JsonLd } from "@/components/seo/JsonLd";
import { Icon } from "@/components/ui/Icon";
import { ServiceMark } from "@/components/ui/ServiceCard";
import { ContactForm } from "@/components/home/ContactForm";
import { PILL_DARK, PILL_LINE } from "@/components/ui/pills";
import { SERVICE_PAGES } from "@/data/services";
import { SERVICE_INFO } from "@/data/service-info";
import { FREELANCE, FREELANCE_SLUGS, type FreelanceCfg } from "@/data/freelance";
import { getPlace, PLACES, placeUrl } from "@/data/places";
import type { Place } from "@/data/places/types";
import { SITE, LOCAL_SERVICE_SLUGS, whatsappLink } from "@/lib/site";

export function FreelanceTemplate({ cfg, p }: { cfg: FreelanceCfg; p: Place }) {
  const sp = SERVICE_PAGES[cfg.slug];
  const info = SERVICE_INFO[cfg.slug];
  const path = `/freelance/${cfg.slug}/${p.slug}`;
  const url = `${SITE.url}${path}`;
  const k = FREELANCE_SLUGS.indexOf(cfg.slug) + 5;
  const rot = <T,>(a: T[], n: number) => (a.length ? Array.from({ length: Math.min(n, a.length) }, (_, i) => a[(k + i) % a.length]) : []);
  const nearby = p.nearby.map(getPlace).filter((x): x is Place => !!x);
  const country = PLACES.find((x) => x.kind === "pays" && x.slug === p.countrySlug);
  const faq = [
    { q: `Pourquoi choisir un freelance plutôt qu'une agence ${p.inName} ?`, a: "Vous avez un interlocuteur unique qui réalise lui-même le travail, sans relais ni frais de structure. En contrepartie, je prends un nombre limité de projets pour garder du temps pour chacun." },
    { q: `Travaillez-vous sur place ${p.inName} ?`, a: "Je travaille principalement à distance (appels, WhatsApp, visioconférence). Des rencontres sont possibles selon le projet et le lieu." },
    ...sp.faq.slice(0, 2),
    ...rot(p.faq, 2),
  ];
  const sectors = p.sectors.length ? [...p.sectors.slice(k % p.sectors.length), ...p.sectors.slice(0, k % p.sectors.length)].slice(0, 4) : [];
  const crumbs = [
    { name: "Accueil", href: "/" },
    { name: "Freelance", href: "/freelance" },
    { name: cfg.short, href: `/freelance/${cfg.slug}` },
    { name: p.name, href: undefined as string | undefined },
  ];
  const ld = [
    { "@context": "https://schema.org", "@type": "Service", name: `${cfg.short} ${p.inName}`, serviceType: sp.tag, url, areaServed: { "@type": p.kind === "pays" ? "Country" : "City", name: p.name }, provider: { "@type": "ProfessionalService", name: SITE.name, url: SITE.url, address: { "@type": "PostalAddress", addressLocality: "Abidjan", addressCountry: "CI" } } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.href ? `${SITE.url}${c.href}` : url })) },
  ];
  const others = FREELANCE_SLUGS.filter((s) => s !== cfg.slug);

  return (
    <>
      <JsonLd data={ld} />
      <section className="bg-sand">
        <div className="grid lg:grid-cols-2">
          <div className="flex flex-col justify-center px-4 py-10 lg:py-24 lg:pr-14 lg:pl-10 xl:pl-16 2xl:pl-24">
            <nav aria-label="Fil d'Ariane" className="mb-6 text-sm text-slate-600">
              <ol className="flex flex-wrap items-center gap-2">
                {crumbs.map((c, i) => (
                  <li key={c.name} className="flex items-center gap-2">
                    {c.href ? <Link href={c.href} className="hover:underline">{c.name}</Link> : <span aria-current="page">{c.name}</span>}
                    {i < crumbs.length - 1 && <span aria-hidden>›</span>}
                  </li>
                ))}
              </ol>
            </nav>
            <div className="mb-5 flex justify-center"><ServiceMark slug={cfg.slug} size={144} /></div>
            <h1 className="text-4xl font-normal leading-[1.08] text-ink sm:text-5xl">{cfg.short} {p.inName} : {cfg.tail}</h1>
            <div className="mt-6 max-w-xl space-y-4 text-lg text-slate-700">{cfg.intro(p).map((t) => <p key={t.slice(0, 30)}>{t}</p>)}</div>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className={PILL_DARK}>Demander un devis</Link>
              <a href={whatsappLink(cfg.msg(p))} className={PILL_LINE}>WhatsApp</a>
            </div>
          </div>
          <div className="relative order-first min-h-[15rem] sm:min-h-[22rem] lg:order-none lg:min-h-[34rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hero-maps.webp" alt={`${cfg.short} ${p.inName}`} width={1672} height={941} className="absolute inset-0 h-full w-full object-cover object-center" fetchPriority="high" />
          </div>
        </div>
      </section>

      <EnBref items={[
        ["Qui ?", "Brou, consultant freelance basé à Abidjan"],
        ["Service", sp.tag],
        ["Où ?", `${p.inName}, à distance ou sur place selon le projet`],
        ["Délai", info.delai.split(".")[0]],
        ["Tarif", info.tarif.split(".")[0]],
        ["Réponse", "Sous 24 h ouvrées"],
      ]} />

      <section className="mx-auto max-w-7xl px-4 py-20" aria-labelledby="pourquoi">
        <h2 id="pourquoi" className="max-w-4xl text-3xl font-normal leading-tight text-ink sm:text-5xl">Pourquoi un freelance {p.inName}</h2>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {cfg.why.map((w, i) => (<li key={w.t} className={`${["bg-white shadow-xl shadow-slate-300/50", "bg-sand", "bg-sage"][i]} rounded-xl p-8`}><h3 className="text-xl font-medium text-ink">{w.t}</h3><p className="mt-3 text-slate-700">{w.d}</p></li>))}
        </ul>
      </section>

      <section className="bg-sand px-4 py-20" aria-labelledby="livrables">
        <div className="mx-auto max-w-7xl">
          <h2 id="livrables" className="text-3xl font-normal text-ink sm:text-5xl">Ce que vous recevez</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-[2fr_1fr]">
            <ul className="space-y-3 rounded-xl bg-white p-7">
              {info.livrables.map((x) => (<li key={x} className="flex gap-3 text-slate-800"><Icon name="check" className="mt-1 w-5 h-5 shrink-0" />{x}</li>))}
            </ul>
            <dl className="space-y-5 rounded-xl bg-white p-7">
              <div><dt className="text-sm font-medium text-ink">Ce qu'il me faut de vous</dt><dd className="mt-1 text-sm text-slate-700">{info.prerequis.join(" · ")}</dd></div>
              <div><dt className="text-sm font-medium text-ink">Non inclus</dt><dd className="mt-1 text-sm text-slate-700">{info.nonInclus.join(" · ")}</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20" aria-labelledby="local">
        <h2 id="local" className="max-w-4xl text-3xl font-normal leading-tight text-ink sm:text-5xl">{p.name} : ce que cherchent vos clients</h2>
        <p className="mt-8 max-w-4xl text-lg text-slate-700">{p.searchHabits}</p>
        {sectors.length > 0 && (
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {sectors.map((s, i) => (<li key={s.name} className={`${["bg-white shadow-xl shadow-slate-300/50", "bg-sage"][i % 2]} rounded-xl p-7`}><h3 className="text-xl font-medium text-ink">{s.name}</h3><p className="mt-2 text-slate-700">{s.text}</p></li>))}
          </ul>
        )}
        {p.districts.length > 0 && <p className="mt-8 max-w-3xl text-slate-700">{p.kind === "pays" ? "Villes couvertes" : "Zones couvertes"} : {p.districts.join(", ")}.</p>}
      </section>

      <section className="bg-sage px-4 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div>
            <p className="inline-block rounded-full bg-white px-4 py-1 text-xs font-medium text-ink">Exemple illustratif</p>
            <h2 className="mt-4 text-3xl font-normal leading-tight text-ink sm:text-4xl">{p.caseStudy.title}</h2>
            <p className="mt-5 text-lg text-slate-800">{p.caseStudy.context}</p>
            <p className="mt-6 rounded-xl bg-white p-6 text-ink">{p.caseStudy.goal}</p>
          </div>
          <ul className="space-y-3 self-center">
            {p.caseStudy.actions.map((a) => (<li key={a} className="flex gap-3 border-b border-ink/20 pb-3 text-slate-900"><Icon name="check" className="mt-1 w-5 h-5 shrink-0" />{a}</li>))}
          </ul>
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
            <h2 className="text-3xl font-normal leading-tight text-ink sm:text-5xl">Parlons de votre projet {p.inName}</h2>
            <p className="mt-6 max-w-md text-lg text-slate-700">Réponse sous 24 h, devis détaillé adapté à votre projet.</p>
            <a href={whatsappLink(cfg.msg(p))} className={`${PILL_DARK} mt-8`}>Écrire sur WhatsApp</a>
          </div>
          <div><ContactForm /></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div><h2 className="text-lg font-medium text-ink">Autres freelances {p.inName}</h2><ul className="mt-4 space-y-2 text-sm">{others.map((s) => <li key={s}><Link href={`/freelance/${s}/${p.slug}`} className="hover:underline">{FREELANCE[s].short} {p.inName}</Link></li>)}</ul></div>
          <div><h2 className="text-lg font-medium text-ink">{cfg.short} ailleurs</h2><ul className="mt-4 space-y-2 text-sm">
            {country && country.slug !== p.slug && <li><Link href={`/freelance/${cfg.slug}/${country.slug}`} className="hover:underline">{cfg.short} {country.inName}</Link></li>}
            {nearby.map((n) => <li key={n.slug}><Link href={`/freelance/${cfg.slug}/${n.slug}`} className="hover:underline">{cfg.short} {n.inName}</Link></li>)}
            <li><Link href={`/freelance/${cfg.slug}`} className="hover:underline">Toutes les villes</Link></li>
          </ul></div>
          <div><h2 className="text-lg font-medium text-ink">Ressources</h2><ul className="mt-4 space-y-2 text-sm"><li><Link href={`/${cfg.slug}`} className="hover:underline">{sp.tag}</Link></li>{(LOCAL_SERVICE_SLUGS as readonly string[]).includes(cfg.slug) && <li><Link href={`/${cfg.slug}/${p.slug}`} className="hover:underline">{sp.tag} {p.inName}</Link></li>}<li><Link href={placeUrl(p)} className="hover:underline">Consultant SEO {p.inName}</Link></li><li><Link href="/blog" className="hover:underline">Le blog</Link></li><li><Link href="/tarifs" className="hover:underline">Tarifs</Link></li><li><Link href="/freelance" className="hover:underline">Tous les services freelance</Link></li><li><Link href="/contact" className="hover:underline">Contact</Link></li></ul></div>
        </div>
      </section>
    </>
  );
}
