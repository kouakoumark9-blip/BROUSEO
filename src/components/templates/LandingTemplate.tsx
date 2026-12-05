import Link from "next/link";
import { GUIDES } from "@/data/guides";
import { EnBref } from "@/components/seo/EnBref";
import type { ServicePage } from "@/data/services";
import { PILL_DARK, PILL_LINE } from "@/components/ui/pills";
import { Icon } from "@/components/ui/Icon";
import { ServiceCard, ServiceMark } from "@/components/ui/ServiceCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactForm } from "@/components/home/ContactForm";
import { SERVICES, SITE, LOCAL_SERVICE_SLUGS, whatsappLink } from "@/lib/site";
import { PLACES } from "@/data/places";
import { SERVICE_INFO } from "@/data/service-info";
import { RELATED_SERVICES, postsForService } from "@/data/links";
import { POSTS } from "@/data/blog";


export function LandingTemplate({ p }: { p: ServicePage }) {
  const isHome = !p.slug;
  const url = isHome ? SITE.url : `${SITE.url}/${p.slug}`;
  const org = { "@type": "ProfessionalService", name: SITE.name, url: SITE.url, address: { "@type": "PostalAddress", addressLocality: "Abidjan", addressCountry: "CI" } };
  const ld = isHome ? [
    { "@context": "https://schema.org", ...org, description: p.metaDesc, email: SITE.email, areaServed: ["Côte d'Ivoire", "Afrique de l'Ouest"] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ] : [
    { "@context": "https://schema.org", "@type": "Service", name: p.tag, description: p.metaDesc, url, areaServed: ["Côte d'Ivoire", "Afrique de l'Ouest"], provider: { "@type": "ProfessionalService", name: SITE.name, url: SITE.url, address: { "@type": "PostalAddress", addressLocality: "Abidjan", addressCountry: "CI" } } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Accueil", item: SITE.url }, { "@type": "ListItem", position: 2, name: p.tag, item: url }] },
  ];
  const cardStyle = ["bg-white shadow-2xl shadow-slate-300/60", "bg-sand", "bg-sage", "bg-ink text-white"];
  const icons = ["search", "globe", "chart", "check"];
  return (
    <>
      <JsonLd data={ld} />

      {/* Hero : texte à gauche, grande image à droite */}
      <section className="bg-sand">
        <div className="grid lg:grid-cols-2">
          <div className="flex flex-col justify-center px-4 py-10 lg:py-24 lg:pr-14 lg:pl-10 xl:pl-16 2xl:pl-24">
            {!isHome && (
              <nav aria-label="Fil d'Ariane" className="mb-6 text-sm text-slate-600">
                <Link href="/" className="hover:underline">Accueil</Link> <span aria-hidden>›</span> <span>{p.tag}</span>
              </nav>
            )}
            {!isHome && <div className="mb-5 flex justify-center"><ServiceMark slug={p.slug} size={144} /></div>}
            <h1 className="text-4xl font-normal leading-[1.08] text-ink sm:text-6xl">{p.h1}</h1>
            <p className="mt-6 max-w-xl text-lg text-slate-700">{p.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className={PILL_DARK}>{p.cta}</Link>
              <a href={whatsappLink(`Bonjour Brou SEO, je souhaite un devis pour : ${p.tag}.`)} className={PILL_LINE}>WhatsApp</a>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-700">
              {["Devis sur mesure", "Réponse sous 24 h", "Paiement Mobile Money"].map((t) => (<li key={t} className="flex items-center gap-1.5"><Icon name="check" className="w-4 h-4" />{t}</li>))}
            </ul>
          </div>
          <div className="relative order-first min-h-[15rem] sm:min-h-[22rem] lg:order-none lg:min-h-[34rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hero-maps.webp" alt="Fiche Google Maps d'un café avec avis, itinéraire et réservation" width={1672} height={941} className="absolute inset-0 h-full w-full object-cover object-center" fetchPriority="high" />
          </div>
        </div>
      </section>

      <EnBref items={[
        ["Qui ?", "Brou SEO, consultant SEO freelance et spécialiste e-commerce à Abidjan"],
        ["Service", p.tag],
        ["Pour qui ?", "Entreprises, commerces et boutiques de Côte d'Ivoire et d'Afrique de l'Ouest"],
        ["Comment ?", "Audit, plan d'action, mise en œuvre puis suivi mensuel"],
        ["Tarif", "Sur devis, selon votre projet"],
        ["Délai de réponse", "Sous 24 h ouvrées"],
      ]} />

      {SERVICE_INFO[p.slug] && (
        <section className="mx-auto max-w-7xl px-4 py-16" aria-labelledby="infos">
          <h2 id="infos" className="text-3xl font-normal text-ink sm:text-4xl">Ce que vous recevez, en pratique</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-[2fr_1fr]">
            <div className="rounded-xl bg-white p-7 shadow-xl shadow-slate-300/50">
              <h3 className="text-lg font-medium text-ink">Livrables</h3>
              <ul className="mt-4 space-y-3">
                {SERVICE_INFO[p.slug].livrables.map((x) => (<li key={x} className="flex gap-3 text-slate-800"><Icon name="check" className="mt-1 w-5 h-5 shrink-0" />{x}</li>))}
              </ul>
            </div>
            <dl className="space-y-5 rounded-xl bg-sand p-7">
              <div><dt className="text-sm font-medium text-ink">Délai</dt><dd className="mt-1 text-slate-700">{SERVICE_INFO[p.slug].delai}</dd></div>
              <div><dt className="text-sm font-medium text-ink">Tarif</dt><dd className="mt-1 text-slate-700">{SERVICE_INFO[p.slug].tarif}</dd></div>
            </dl>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {([["Pour qui", SERVICE_INFO[p.slug].pourQui], ["Ce qu'il me faut de vous", SERVICE_INFO[p.slug].prerequis], ["Non inclus", SERVICE_INFO[p.slug].nonInclus]] as const).map(([t, l]) => (
              <div key={t} className="rounded-xl border border-slate-200 p-6"><h3 className="font-medium text-ink">{t}</h3><ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">{l.map((x) => <li key={x}>{x}</li>)}</ul></div>
            ))}
          </div>
        </section>
      )}

      {/* Ce que je mets en place */}
      <section className="px-4 py-20">
        <h2 className="mx-auto max-w-4xl text-center text-3xl font-normal text-ink sm:text-5xl">Ce que je mets en place pour vous</h2>
        <p className="mx-auto mt-5 max-w-2xl text-center text-slate-600">Des actions concrètes pour que votre entreprise apparaisse au bon moment, là où vos clients cherchent.</p>
        <ul className="mx-auto mt-14 grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {p.features.map((f, i) => (
            <li key={f.title} className={`${cardStyle[i % 4]} rounded-xl p-8`}>
              <Icon name={icons[i % 4]} className="w-9 h-9" />
              <h3 className="mt-14 text-xl font-medium">{f.title}</h3>
              <p className={`mt-3 text-sm leading-relaxed ${i % 4 === 3 ? "text-slate-300" : "text-slate-700"}`}>{f.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Insights + chiffres + image */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-normal leading-tight text-ink sm:text-5xl">{p.insights.title}</h2>
          <p className="mt-6 max-w-xl text-lg text-slate-700">{p.insights.text}</p>
          <dl className="mt-10 grid grid-cols-1 gap-6 min-[420px]:grid-cols-2 sm:gap-8">
            {p.insights.stats.map((s) => (<div key={s.l}><dt className="break-words text-2xl font-light leading-tight text-ink sm:text-4xl">{s.v}</dt><dd className="mt-2 text-sm text-slate-600">{s.l}</dd></div>))}
          </dl>
          <Link href="/contact" className={`${PILL_DARK} mt-10`}>{p.cta}</Link>
        </div>
        <div className="overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/clients-fideles.webp" alt="Poignée de main entre un consultant SEO et une cliente après un accord" width={1672} height={941} loading="lazy" className="aspect-[4/3] w-full object-cover" />
        </div>
      </section>

      {/* Bénéfices (avec visuels si disponibles) */}
      <section className="bg-sand px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-3xl text-3xl font-normal text-ink sm:text-5xl">Ce que vous y gagnez</h2>
          <ul className={`mt-12 grid items-start gap-6 ${p.benefits.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
            {p.benefits.map((b) => (
              <li key={b.title} className="flex flex-col overflow-hidden rounded-xl bg-white">
                {b.img && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={b.img.src} alt={b.img.alt} width={1672} height={941} loading="lazy" className="aspect-video w-full object-cover" />
                )}
                <div className="p-7">
                  <h3 className="text-xl font-medium text-ink">{b.title}</h3>
                  <p className="mt-3 text-slate-600">{b.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {isHome && (
        <section id="services" className="mx-auto max-w-7xl px-4 py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-3xl text-3xl font-normal leading-tight text-ink sm:text-5xl">Mes services, de la visibilité aux ventes</h2>
            <Link href="/contact" className={PILL_LINE}>Prendre rendez-vous</Link>
          </div>
          <p className="mt-5 max-w-2xl text-slate-600">Des leviers pour attirer des clients depuis Google et transformer vos visites en commandes.</p>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <ServiceCard key={s.slug} slug={s.slug} title={s.title.replace(/ \(.*\)/, "")} text={s.short} href={`/${s.slug}`} />
            ))}
          </ul>
        </section>
      )}

      {/* Méthode + exemple */}
      <section className="bg-sage px-4 py-20">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-normal leading-tight text-ink sm:text-5xl">Comment on travaille ensemble</h2>
            <p className="mt-6 max-w-md text-lg text-slate-800">Un accompagnement clair, de la première discussion aux premiers résultats.</p>
            <ol className="mt-10 space-y-6">
              {p.steps.map((s, i) => (
                <li key={s.title} className="flex gap-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-white">{i + 1}</span>
                  <div><h3 className="text-xl font-medium text-ink">{s.title}</h3><p className="mt-1 text-slate-800">{s.text}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <figure className="self-center rounded-xl bg-white p-8 sm:p-10">
            <p className="inline-block rounded-full bg-sand px-4 py-1 text-xs font-medium text-ink">Exemple de résultat visé · {p.result.stat}</p>
            <blockquote className="mt-5 text-2xl font-light leading-snug text-ink">« {p.result.quote} »</blockquote>
            <figcaption className="mt-5 text-sm text-slate-600">{p.result.author}</figcaption>
            <p className="mt-6 text-xs text-slate-500">Exemple illustratif. Les résultats varient selon le secteur, la concurrence et le point de départ.</p>
          </figure>
        </div>
      </section>

      {/* Guide détaillé */}
      {GUIDES[p.slug] && (
        <section className="bg-white px-4 py-20" aria-labelledby="guide">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_2fr]">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <h2 id="guide" className="text-3xl font-normal leading-tight text-ink sm:text-4xl">{GUIDES[p.slug].title}</h2>
              <nav aria-label="Sommaire du guide" className="mt-6 hidden text-sm lg:block">
                <ul className="space-y-2 text-slate-600">
                  {GUIDES[p.slug].sections.map((g, i) => <li key={g.h}><a href={`#g${i}`} className="hover:text-ink hover:underline">{g.h}</a></li>)}
                </ul>
              </nav>
            </div>
            <div className="space-y-10">
              {GUIDES[p.slug].sections.map((g, i) => (
                <article key={g.h} id={`g${i}`} className="scroll-mt-24">
                  <h3 className="text-2xl font-medium text-ink">{g.h}</h3>
                  {g.p.map((t) => <p key={t.slice(0, 40)} className="mt-4 leading-relaxed text-slate-700">{t}</p>)}
                  {g.ul && <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-700">{g.ul.map((t) => <li key={t}>{t}</li>)}</ul>}
                </article>
              ))}
              <p className="text-sm text-slate-600">
                Pour aller plus loin : <Link href="/tarifs" className="underline">formules et devis</Link>, <Link href="/realisations" className="underline">exemples de démarche</Link>, <Link href="/blog" className="underline">conseils du blog</Link> ou <Link href="/contact" className="underline">me contacter</Link>.
              </p>
            </div>
          </div>
        </section>
      )}

      {(LOCAL_SERVICE_SLUGS as readonly string[]).includes(p.slug) && (
        <section className="bg-white px-4 py-20" aria-labelledby="villes">
          <div className="mx-auto max-w-7xl">
            <h2 id="villes" className="text-3xl font-normal text-ink sm:text-4xl">{p.tag} : disponible dans toutes ces villes</h2>
            <p className="mt-4 max-w-3xl text-slate-700">Je travaille dans les pays francophones d'Afrique, à distance ou sur place. Choisissez votre pays ou votre ville, ou consultez la version <Link href={`/freelance/${p.slug}`} className="underline">freelance</Link>.</p>
            <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {PLACES.filter((x) => x.kind === "pays").map((c) => (
                <div key={c.slug}>
                  <h3 className="font-medium text-ink"><Link href={`/${p.slug}/${c.slug}`} className="hover:underline">{c.name}</Link></h3>
                  <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-slate-600">
                    {PLACES.filter((x) => x.kind !== "pays" && x.countrySlug === c.slug).map((x) => <li key={x.slug}><Link href={`/${p.slug}/${x.slug}`} className="hover:underline">{x.name}</Link></li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {!isHome && (() => {
        const rel = (RELATED_SERVICES[p.slug] ?? []).map((s) => SERVICES.find((x) => x.slug === s)).filter((x): x is (typeof SERVICES)[number] => !!x);
        const posts = postsForService(p.slug).map((s) => POSTS.find((x) => x.slug === s)).filter((x): x is (typeof POSTS)[number] => !!x).slice(0, 3);
        return (
          <section className="mx-auto max-w-7xl px-4 py-16" aria-labelledby="complements">
            <h2 id="complements" className="text-2xl font-medium text-ink sm:text-3xl">À associer avec ce service</h2>
            <div className="mt-8 grid gap-10 md:grid-cols-3">
              <div><h3 className="font-medium text-ink">Services complémentaires</h3><ul className="mt-3 space-y-2 text-sm">{rel.map((s) => <li key={s.slug}><Link href={`/${s.slug}`} className="hover:underline">{s.title.replace(/ \(.*\)/, "")}</Link></li>)}</ul></div>
              {posts.length > 0 && <div><h3 className="font-medium text-ink">À lire</h3><ul className="mt-3 space-y-2 text-sm">{posts.map((a) => <li key={a.slug}><Link href={`/blog/${a.slug}`} className="hover:underline">{a.title}</Link></li>)}</ul></div>}
              <div><h3 className="font-medium text-ink">Pour aller plus loin</h3><ul className="mt-3 space-y-2 text-sm"><li><Link href={`/freelance/${p.slug}`} className="hover:underline">{p.tag} : freelance par pays et ville</Link></li><li><Link href="/tarifs" className="hover:underline">Tarifs et formules</Link></li><li><Link href="/realisations" className="hover:underline">Réalisations</Link></li><li><Link href="/pays" className="hover:underline">Pays et villes couverts</Link></li></ul></div>
            </div>
          </section>
        );
      })()}

      {/* FAQ */}
      <section className="px-4 py-20">
        <h2 className="mx-auto max-w-3xl text-3xl font-normal text-ink sm:text-5xl">Questions fréquentes</h2>
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
          {p.faq.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium text-ink">{f.q}<span className="text-2xl font-light text-slate-500 transition group-open:rotate-45">+</span></summary>
              <p className="mt-3 text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA + formulaire */}
      <section className="bg-sand px-4 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div className="self-center">
            <h2 className="text-3xl font-normal leading-tight text-ink sm:text-5xl">Parlons de votre projet</h2>
            <p className="mt-6 max-w-md text-lg text-slate-700">Réponse sous 24 h. Basé à Abidjan, j'interviens dans toute la Côte d'Ivoire et en Afrique de l'Ouest.</p>
            <a href={whatsappLink(`Bonjour Brou SEO, je souhaite un devis pour : ${p.tag}.`)} className={`${PILL_DARK} mt-8`}>Écrire sur WhatsApp</a>
          </div>
          <div><ContactForm /></div>
        </div>
      </section>
    </>
  );
}
