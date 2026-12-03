import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/seo/JsonLd";
import { FAQ, HOME_FAQ } from "@/components/home/FAQ";
import { ContactForm } from "@/components/home/ContactForm";
import { SERVICES, SITE, whatsappLink } from "@/lib/site";

const STATS = [
  { icon: "rocket", v: "+150", l: "sites créés" },
  { icon: "users", v: "+300", l: "entreprises accompagnées" },
  { icon: "trophy", v: "Top 3", l: "Google" },
  { icon: "pin", v: "10 pays", l: "d'Afrique de l'Ouest" },
];
const WHY = ["Expertise locale à Abidjan", "Résultats mesurables", "Accompagnement personnalisé", "Support en français", "Paiement Mobile Money"];
const TESTI = [
  { n: "Awa Koné", r: "Gérante, Boutique Mode", t: "Grâce à SEO Afrique, notre site est en première page sur Google." },
  { n: "M. Traoré", r: "Directeur, PME", t: "Une équipe professionnelle et réactive. Merci !" },
  { n: "Fatou Diarra", r: "Fondatrice, E-commerce", t: "Notre visibilité sur Google a vraiment décollé." },
];
const WORKS = [["Immobilier", "+210 % de trafic en 6 mois"], ["Voyage", "Top 3 sur « agence de voyage Abidjan »"], ["Hôtellerie", "+85 demandes de réservation / mois"]];

export default function Home() {
  const ld = [
    { "@context": "https://schema.org", "@type": "Organization", name: SITE.name, url: SITE.url, email: SITE.email, telephone: SITE.phone },
    { "@context": "https://schema.org", "@type": "ProfessionalService", name: SITE.name, url: SITE.url, telephone: SITE.phone, email: SITE.email, priceRange: "$$",
      address: { "@type": "PostalAddress", addressLocality: "Abidjan", addressCountry: "CI" }, areaServed: ["Côte d'Ivoire", "Afrique de l'Ouest"] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: HOME_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  return (
    <>
      <JsonLd data={ld} />
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-orange-50">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="rounded-full bg-accent px-4 py-1 text-sm font-medium text-white">Agence SEO en Afrique de l'Ouest</span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight text-brand-dark sm:text-5xl">
              Soyez <span className="text-accent">n°1</span> sur Google à Abidjan et en Afrique de l'Ouest
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-600">Référencement SEO, création de sites web, logiciels, Google Business, Search Console et Merchant Center : nous rendons votre entreprise visible et rentable.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/contact">Obtenir un devis gratuit</Button>
              <Button href="#services" variant="outline">Voir nos services</Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="rounded-3xl bg-white p-6 shadow-2xl ring-1 ring-slate-100">
              <p className="text-3xl font-bold"><span className="text-blue-600">G</span><span className="text-red-500">o</span><span className="text-yellow-500">o</span><span className="text-blue-600">g</span><span className="text-green-600">l</span><span className="text-red-500">e</span></p>
              <div className="mt-3 rounded-full border px-4 py-2 text-sm text-slate-500">agence seo abidjan</div>
              <div className="mt-4 flex items-center gap-3 rounded-xl bg-orange-50 p-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent font-bold text-white">1</span>
                <div><p className="font-bold">1ère position</p><p className="flex text-accent">{[0,1,2,3,4].map(i=><Icon key={i} name="star" className="w-4 h-4" />)}</p></div>
              </div>
              <svg viewBox="0 0 200 80" className="mt-4 w-full" aria-hidden="true"><path d="M5 70 L60 50 L110 55 L195 8" stroke="#16A34A" strokeWidth="5" fill="none" strokeLinecap="round" /><rect x="20" y="55" width="22" height="25" fill="#0B3D91"/><rect x="70" y="42" width="22" height="38" fill="#0B3D91"/><rect x="120" y="28" width="22" height="52" fill="#0B3D91"/></svg>
            </div>
          </div>
        </div>
      </section>

      {/* Chiffres */}
      <section className="bg-brand text-white">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 lg:grid-cols-4">
          {STATS.map((s) => (
            <li key={s.l} className="flex items-center gap-3"><Icon name={s.icon} className="w-9 h-9 text-accent" /><div><p className="text-2xl font-bold">{s.v}</p><p className="text-sm text-blue-100">{s.l}</p></div></li>
          ))}
        </ul>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-7xl px-4 py-20">
        <div className="text-center"><span className="rounded-full bg-accent px-4 py-1 text-sm text-white">Nos services</span>
          <h2 className="mt-4 text-3xl font-bold text-brand-dark">Des solutions digitales complètes pour votre croissance</h2></div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <Link key={s.slug} href={`/${s.slug}`} className="rounded-2xl bg-white p-7 text-center shadow-md ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-xl">
              <Icon name={s.icon} className="mx-auto w-10 h-10 text-brand" />
              <h3 className="mt-4 font-bold text-brand-dark">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{s.short}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Zones */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-brand-dark">Zones d'intervention</h2>
            <p className="mt-4 text-slate-600">Basés à Abidjan, nous accompagnons des entreprises dans toute la Côte d'Ivoire et dans 15 pays d'Afrique de l'Ouest.</p>
            <ul className="mt-6 flex flex-wrap gap-2 text-sm">
              {[["referencement-google/abidjan","Abidjan"],["referencement-google/yamoussoukro","Yamoussoukro"],["referencement-google/bouake","Bouaké"],["pays/senegal","Sénégal"],["pays/mali","Mali"],["pays/burkina-faso","Burkina Faso"],["pays/togo","Togo"],["pays/benin","Bénin"],["pays/ghana","Ghana"]].map(([h,l])=>(
                <li key={h}><Link href={`/${h}`} className="inline-block rounded-full bg-white px-4 py-2 shadow-sm ring-1 ring-slate-200 hover:text-accent">{l}</Link></li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-brand p-8 text-white"><Icon name="pin" className="w-10 h-10 text-accent" /><p className="mt-3 text-2xl font-bold">Basée à Abidjan, Côte d'Ivoire</p><p className="mt-2 text-blue-100">Présence dans toute l'Afrique de l'Ouest francophone et anglophone.</p></div>
        </div>
      </section>

      {/* Pourquoi nous */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <h2 className="text-3xl font-bold text-brand-dark">Pourquoi choisir SEO Afrique ?</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w) => (<li key={w} className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-100"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-growth"><Icon name="check" className="w-5 h-5" /></span>{w}</li>))}
        </ul>
      </section>

      {/* Réalisations */}
      <section className="bg-slate-50 py-20"><div className="mx-auto max-w-7xl px-4">
        <h2 className="text-3xl font-bold text-brand-dark">Nos réalisations</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {WORKS.map(([t, r]) => (<article key={t} className="rounded-2xl bg-white p-6 shadow-md"><div className="h-32 rounded-xl bg-gradient-to-br from-brand to-blue-400" /><h3 className="mt-4 font-bold">{t}</h3><p className="text-sm text-slate-600">{r}</p></article>))}
        </div></div></section>

      {/* Témoignages */}
      <section className="mx-auto max-w-7xl px-4 py-20">
        <h2 className="text-center text-3xl font-bold text-brand-dark">Ils nous font confiance</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TESTI.map((t) => (<blockquote key={t.n} className="rounded-2xl bg-white p-6 text-center shadow-md ring-1 ring-slate-100">
            <p className="flex justify-center text-accent">{[0,1,2,3,4].map(i=><Icon key={i} name="star" className="w-5 h-5" />)}</p>
            <p className="mt-3 text-slate-700">« {t.t} »</p><footer className="mt-4 text-sm"><strong>{t.n}</strong><br /><span className="text-slate-500">{t.r}</span></footer></blockquote>))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-20 px-4"><h2 className="mb-10 text-center text-3xl font-bold text-brand-dark">Questions fréquentes</h2><FAQ /></section>

      {/* CTA + formulaire */}
      <section className="bg-brand py-20 text-white"><div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-2">
        <div><h2 className="text-3xl font-bold">Parlons de votre projet digital !</h2>
          <p className="mt-4 text-blue-100">Une équipe disponible pour répondre à toutes vos questions.</p>
          <ul className="mt-6 space-y-2 text-blue-50"><li>📍 Abidjan, Côte d'Ivoire</li><li>✉️ {SITE.email}</li><li>📞 {SITE.phone}</li></ul>
          <a href={whatsappLink()} className="mt-6 inline-block rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white">Écrire sur WhatsApp</a></div>
        <div className="text-slate-900"><ContactForm /></div>
      </div></section>
    </>
  );
}
