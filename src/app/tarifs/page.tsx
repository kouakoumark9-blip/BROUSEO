import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Crumbs } from "@/components/templates/PageShell";
import { PILL_DARK, PILL_LINE } from "@/components/ui/pills";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: { absolute: "Tarifs SEO et création de site web à Abidjan, sur devis" },
  description: "Formules de référencement Google, fiche Maps et site web sur devis à Abidjan : prix adapté à votre secteur, paiement Orange Money, MTN, Moov ou Wave.",
  alternates: { canonical: "/tarifs" },
};

const PLANS = [
  { name: "Audit & fiche Google", tag: "Pour démarrer", items: ["Audit de votre visibilité", "Création ou optimisation de la fiche Google Business Profile", "Plan d'action priorisé", "Prise en main de la collecte d'avis"] },
  { name: "SEO local mensuel", tag: "Le plus demandé", items: ["Optimisation continue du site et de la fiche Maps", "Contenus et pages locales", "Suivi Search Console et rapport mensuel", "Points réguliers par WhatsApp ou visio"] },
  { name: "Site & boutique", tag: "Pour vendre en ligne", items: ["Site vitrine ou boutique rapide sur mobile", "Paiement Mobile Money et WhatsApp", "Flux Google Merchant Center selon éligibilité", "Formation à la mise à jour du contenu"] },
];

const FAQ: [string, string][] = [
  ["Pourquoi pas de prix affichés ?", "Chaque projet est différent : nombre de pages, concurrence, nombre d'établissements, fréquence du suivi. Un devis détaillé évite les formules qui ne correspondent pas à votre besoin."],
  ["Comment obtenir un devis ?", "Écrivez-moi via le formulaire de contact ou WhatsApp en décrivant votre activité et votre objectif. Je réponds sous 24 h ouvrées avec un devis détaillé."],
  ["Quels moyens de paiement acceptez-vous ?", "Orange Money, MTN Money, Moov Money, Wave ou virement, avec un acompte à la commande et une facturation claire."],
  ["Le suivi mensuel est-il obligatoire ?", "Non, mais le référencement est un travail dans la durée : les résultats se consolident sur plusieurs mois. Le suivi permet d'ajuster les actions selon les données."],
  ["Garantissez-vous une position sur Google ?", "Non : personne ne peut la garantir. Je m'engage sur la méthode, les actions réalisées et un suivi transparent."],
  ["Puis-je commencer par une seule prestation ?", "Oui. Beaucoup de clients démarrent par la fiche Google Business Profile ou par un site, puis ajoutent le suivi SEO."],
];

export default function Page() {
  return (
    <>
      <Crumbs items={[{ name: "Tarifs", path: "/tarifs" }]} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: PLANS.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name })) }} />
      <PageHero crumb="Tarifs" title="Des formules claires, un devis sur mesure" intro="Le prix dépend de votre secteur, de la concurrence et de vos objectifs. Chaque projet commence par un échange pour cadrer vos besoins, puis je vous remets un devis détaillé." />
      <section className="mx-auto max-w-7xl px-4 py-16">
        <ul className="grid gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <li key={p.name} className={`${["bg-white shadow-xl shadow-slate-300/50", "bg-ink text-white", "bg-sand"][i]} flex flex-col rounded-xl p-8`}>
              <p className={`text-sm ${i === 1 ? "text-orange-300" : "text-slate-600"}`}>{p.tag}</p>
              <h2 className="mt-2 text-2xl font-medium">{p.name}</h2>
              <p className="mt-4 text-3xl font-light">Sur devis</p>
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {p.items.map((t) => (<li key={t} className="flex gap-3"><Icon name="check" className="mt-0.5 w-4 h-4 shrink-0" />{t}</li>))}
              </ul>
              <Link href="/contact" className={`${i === 1 ? "bg-white !text-ink hover:bg-sand " : ""}${i === 1 ? "inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-medium" : PILL_DARK} mt-8`}>Demander un devis</Link>
            </li>
          ))}
        </ul>
        <div className="mt-14 grid gap-8 text-slate-700 md:grid-cols-3">
          <div><h3 className="text-lg font-medium text-ink">Ce qui fait varier le prix</h3><p className="mt-2 text-sm">Nombre de pages ou de produits, niveau de concurrence, nombre d'établissements à gérer et fréquence du suivi.</p></div>
          <div><h3 className="text-lg font-medium text-ink">Paiement</h3><p className="mt-2 text-sm">Orange Money, MTN Money, Moov Money, Wave ou virement, avec acompte à la commande et facturation claire.</p></div>
          <div><h3 className="text-lg font-medium text-ink">Sans engagement caché</h3><p className="mt-2 text-sm">Le devis détaille ce qui est inclus. Je ne promets pas de position garantie sur Google : je m'engage sur la méthode et le suivi.</p></div>
        </div>
        <section className="mt-16" aria-labelledby="faq">
          <h2 id="faq" className="text-3xl font-normal text-ink">Questions sur les tarifs</h2>
          <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
            {FAQ.map(([q, a]) => (<details key={q} className="py-5"><summary className="cursor-pointer text-lg font-medium text-ink">{q}</summary><p className="mt-3 text-slate-600">{a}</p></details>))}
          </div>
        </section>
        <div className="mt-12 flex flex-wrap gap-3"><Link href="/contact" className={PILL_DARK}>Demander un devis</Link><Link href="/realisations" className={PILL_LINE}>Voir des exemples de démarche</Link></div>
      </section>
    </>
  );
}
