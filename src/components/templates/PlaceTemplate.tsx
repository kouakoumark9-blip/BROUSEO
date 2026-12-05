import { FREELANCE } from "@/data/freelance";
import Link from "next/link";
import { EnBref } from "@/components/seo/EnBref";
import type { Place } from "@/data/places/types";
import { getPlace, placeUrl, PLACES } from "@/data/places";
import { LOCAL_SERVICE_SLUGS, SERVICES, SITE, whatsappLink } from "@/lib/site";

const FALLBACK = (i: number, inName: string) => [
  `Campagnes Google Ads ${inName} : annonces ciblées sur les recherches locales, budget maîtrisé et suivi des appels, messages WhatsApp et demandes de devis.`,
  `Création de votre boutique en ligne PrestaShop ${inName} : catalogue, paiement, livraison et référencement Google.`,
  `Création de boutique Shopify ${inName} : lancement rapide, design mobile, livraison et préparation pour Google.`,
  `Installation de Google Analytics 4 et Tag Manager ${inName} : suivi des appels, clics WhatsApp, demandes et ventes.`,
][i - 6] ?? "";
import { Icon } from "@/components/ui/Icon";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactForm } from "@/components/home/ContactForm";
import { PILL_DARK, PILL_LINE } from "@/components/ui/pills";

const CARD = ["bg-white shadow-2xl shadow-slate-300/60", "bg-sand", "bg-sage"];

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
    { "@context": "https://schema.org", "@type": "ProfessionalService", name: `${SITE.name} - Consultant SEO ${p.inName}`, url, description: p.intro[1] ?? p.intro[0], email: SITE.email,
      areaServed: { "@type": p.kind === "pays" ? "Country" : "City", name: p.name }, address: { "@type": "PostalAddress", addressLocality: "Abidjan", addressCountry: "CI" } },
    { "@context": "https://schema.org", "@type": "Service", serviceType: "Référencement Google (SEO)", name: `Référencement Google ${p.inName}`, url, areaServed: p.name, provider: { "@type": "ProfessionalService", name: SITE.name, url: SITE.url } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.href ? `${SITE.url}${c.href}` : url })) },
  ];

  return (
    <>
      <JsonLd data={ld} />

      {/* Hero */}
      <section className="bg-sand">
        <div className="grid lg:grid-cols-2">
          <div className="flex flex-col justify-center px-4 py-10 lg:py-24 lg:pr-14 lg:pl-10 xl:pl-16 2xl:pl-24">
            <nav aria-label="Fil d'Ariane" className="mb-6 text-sm text-slate-600">
              <ol className="flex flex-wrap items-center gap-2">
                {crumbs.map((c, i) => (
                  <li key={c.name} className="flex items-center gap-2">
                    {c.href ? <Link href={c.href} className="hover:underline">{c.name}</Link> : <span aria-current={i === crumbs.length - 1 ? "page" : undefined}>{c.name}</span>}
                    {i < crumbs.length - 1 && <span aria-hidden>›</span>}
                  </li>
                ))}
              </ol>
            </nav>
            <h1 className="text-4xl font-normal leading-[1.08] text-ink sm:text-5xl">Consultant SEO et référencement Google {p.inName}</h1>
            <div className="mt-6 max-w-xl space-y-4 text-lg text-slate-700">
              {(p.intro.length > 1 ? p.intro.slice(1) : p.intro).map((t) => <p key={t.slice(0, 30)}>{t}</p>)}
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className={PILL_DARK}>Demander un devis</Link>
              <a href={whatsappLink(msg)} className={PILL_LINE}>WhatsApp</a>
            </div>
          </div>
          <div className="relative order-first min-h-[15rem] sm:min-h-[22rem] lg:order-none lg:min-h-[34rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hero-maps.webp" alt={`Exemple de fiche Google Maps pour une entreprise ${p.inName}`} width={1672} height={941} className="absolute inset-0 h-full w-full object-cover object-center" fetchPriority="high" />
          </div>
        </div>
      </section>

      <EnBref items={[
        ["Qui ?", "Brou SEO, consultant SEO freelance basé à Abidjan"],
        ["Pour qui ?", `Entreprises, commerces et boutiques en ligne ${p.inName}`],
        ["Quoi ?", "Référencement Google, fiche Google Maps, site web rapide, Search Console et Merchant Center"],
        ["Comment ?", "Audit, plan d'action, mise en œuvre puis suivi mensuel des résultats"],
        ["Délai de réponse", "Sous 24 h ouvrées, devis détaillé"],
        ["Intervention", `${p.inName}, à distance ou sur place selon le projet`],
      ]} />

      {/* 6 services */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-3xl text-3xl font-normal leading-tight text-ink sm:text-5xl">Mes {SERVICES.length} services {p.inName}</h2>
          <Link href="/contact" className={PILL_LINE}>Prendre rendez-vous</Link>
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.slug} slug={s.slug} title={s.title.replace(/ \(.*\)/, "")} text={p.services[i] ?? FALLBACK(i, p.inName)} href={(LOCAL_SERVICE_SLUGS as readonly string[]).includes(s.slug) ? `/${s.slug}/${p.slug}` : `/${s.slug}`} />
          ))}
        </ul>
      </section>

      {/* Pourquoi local */}
      <section className="bg-sand px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-4xl text-3xl font-normal leading-tight text-ink sm:text-5xl">Pourquoi le référencement local {p.inName}</h2>
          <p className="mt-8 max-w-4xl text-lg text-slate-700">{p.searchHabits}</p>
          
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {p.whyLocal.map((w, i) => (
              <article key={w.title} className={`${["bg-white", "bg-sage", "bg-ink text-white"][i % 3]} rounded-xl p-8`}>
                <h3 className="text-xl font-medium">{w.title}</h3>
                <p className={`mt-3 ${i % 3 === 2 ? "text-slate-300" : "text-slate-700"}`}>{w.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Secteurs */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <h2 className="max-w-3xl text-3xl font-normal text-ink sm:text-5xl">Les secteurs que j'accompagne {p.inName}</h2>
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {p.sectors.map((s, i) => (<li key={s.name} className={`${CARD[i % 3]} rounded-xl p-7`}><h3 className="text-xl font-medium text-ink">{s.name}</h3><p className="mt-2 text-slate-700">{s.text}</p></li>))}
        </ul>
      </section>

      {/* Quartiers / villes */}
      <section className="bg-sand px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-3xl text-3xl font-normal text-ink sm:text-5xl">{p.districtsTitle}</h2>
          <p className="mt-5 max-w-3xl text-slate-700">{p.districtsText}</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {p.districts.map((d) => {
              const link = districtLinks(d) ?? PLACES.find((x) => x.name === d && x.kind !== "pays");
              const cls = "inline-block rounded-full border border-ink/30 bg-white px-5 py-2 text-sm";
              return <li key={d}>{link ? <Link href={placeUrl(link)} className={`${cls} hover:border-ink`}>{d}</Link> : <span className={cls}>{d}</span>}</li>;
            })}
          </ul>
        </div>
      </section>

      {/* Étude de cas */}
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

      {/* Témoignage (uniquement s'il est réel) */}
      {p.testimonial && (
        <section className="bg-sand px-4 py-16">
          <figure className="mx-auto max-w-3xl">
            <blockquote className="text-3xl font-light text-ink">« {p.testimonial.quote} »</blockquote>
            <figcaption className="mt-4 text-slate-600">{p.testimonial.author}, {p.testimonial.role}</figcaption>
          </figure>
        </section>
      )}

      {/* Déroulement */}
      <section className="bg-white px-4 py-20" aria-labelledby="etapes">
        <div className="mx-auto max-w-4xl">
          <h2 id="etapes" className="text-3xl font-normal text-ink sm:text-4xl">Votre projet de référencement {p.inName}, étape par étape</h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-700">
            {p.kind === "pays"
              ? `Pour une entreprise ${p.inName}, le travail commence par la compréhension de votre marché, de vos clients et de la façon dont ils cherchent en ligne. Voici comment se déroule concrètement l'accompagnement.`
              : `Pour une entreprise ${p.inName}, le référencement commence par ce que vos clients tapent réellement sur leur téléphone${p.districts.length ? `, par exemple en mentionnant ${p.districts.slice(0, 3).join(", ")}` : ""}. Voici comment se déroule concrètement l'accompagnement.`}
          </p>
          <ol className="mt-8 space-y-6">
            {[
              ["Échange et cadrage", `Nous parlons de votre activité${p.sectors.length ? `, qu'elle relève de ${p.sectors.slice(0, 3).map((x) => x.name.toLowerCase()).join(", ")} ou d'un autre domaine` : ""}, de votre zone d'intervention et de vos objectifs : plus d'appels, de visites en boutique, de commandes ou de demandes de devis.`],
              ["Analyse de votre présence actuelle", "J'examine votre site, votre fiche Google Business Profile, vos coordonnées sur le web et vos concurrents locaux, pour repérer ce qui bloque et ce qui peut progresser rapidement."],
              ["Plan d'action priorisé", "Je vous remets des actions classées par effet attendu et par effort : correction technique, pages à créer, fiche Google à compléter, contenus à rédiger, avis à collecter."],
              ["Mise en œuvre", "Je réalise les actions retenues ou je vous accompagne pour les réaliser vous-même : optimisation du site, création de pages utiles, fiche Maps, données structurées, connexion de Search Console."],
              ["Mesure et ajustements", "Chaque mois, je vous communique des indicateurs concrets (requêtes, clics, appels, demandes) et nous décidons ensemble des priorités du mois suivant."],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-medium text-white">{i + 1}</span>
                <div><h3 className="text-xl font-medium text-ink">{t}</h3><p className="mt-1 text-slate-700">{d}</p></div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-slate-700">
            Les délais dépendent de votre secteur, de la concurrence et de l'état de départ de votre site. Aucune position n'est garantie : je m'engage sur la méthode et sur le suivi. Pour en savoir plus, consultez nos <Link href="/tarifs" className="underline">formules</Link>, le <Link href="/blog" className="underline">blog</Link> ou la page <Link href="/referencement-google-seo" className="underline">référencement Google (SEO)</Link>.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-20">
        <h2 className="mx-auto max-w-3xl text-3xl font-normal text-ink sm:text-5xl">Questions fréquentes {p.inName}</h2>
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
          {p.faq.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium text-ink">{f.q}<span className="text-2xl font-light text-slate-500 transition group-open:rotate-45">+</span></summary>
              <p className="mt-3 text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Devis */}
      <section className="bg-sage px-4 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div className="self-center">
            <h2 className="text-3xl font-normal leading-tight text-ink sm:text-5xl">Demandez votre devis {p.inName}</h2>
            <p className="mt-6 max-w-md text-lg text-slate-800">Réponse sous 24 h, devis détaillé adapté à votre projet.</p>
            <a href={whatsappLink(msg)} className={`${PILL_DARK} mt-8`}>Écrire sur WhatsApp</a>
          </div>
          <div><ContactForm /></div>
        </div>
      </section>

      {/* Maillage interne */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {nearby.length > 0 && (
            <div><h2 className="text-lg font-medium text-ink">Autres zones proches</h2><ul className="mt-4 space-y-2 text-sm">{nearby.map((n) => (<li key={n.slug}><Link href={placeUrl(n)} className="hover:underline">SEO {n.inName}</Link></li>))}</ul></div>
          )}
          <div><h2 className="text-lg font-medium text-ink">Mes services</h2><ul className="mt-4 space-y-2 text-sm">{SERVICES.map((s) => (<li key={s.slug}><Link href={`/${s.slug}`} className="hover:underline">{s.title.replace(/ \(.*\)/, "")}</Link></li>))}</ul></div>
          <div><h2 className="text-lg font-medium text-ink">Freelance {p.inName}</h2><ul className="mt-4 space-y-2 text-sm">{SERVICES.map((s) => (<li key={s.slug}><Link href={`/freelance/${s.slug}/${p.slug}`} className="hover:underline">{FREELANCE[s.slug].short} {p.inName}</Link></li>))}</ul></div>
          <div><h2 className="text-lg font-medium text-ink">Ressources</h2><ul className="mt-4 space-y-2 text-sm"><li><Link href="/pays" className="hover:underline">Tous les pays</Link></li><li><Link href="/freelance" className="hover:underline">Freelance par service</Link></li><li><Link href="/blog" className="hover:underline">Le blog SEO</Link></li><li><Link href="/tarifs" className="hover:underline">Tarifs</Link></li><li><Link href="/realisations" className="hover:underline">Réalisations</Link></li></ul></div>
        </div>
      </section>
    </>
  );
}
