import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Crumbs, Faq } from "@/components/templates/PageShell";
import { PILL_DARK } from "@/components/ui/pills";

export const metadata: Metadata = {
  title: { absolute: "Exemples de projets SEO local et e-commerce en Afrique" },
  description: "Trois scénarios types : restaurant sur Google Maps, boutique en ligne avec Mobile Money, cabinet de services. Actions menées et indicateurs de suivi.",
  alternates: { canonical: "/realisations" },
};

const CASES = [
  { title: "Restaurant : être trouvé sur Google Maps", ctx: "Un restaurant apprécié des habitués mais peu visible pour les nouveaux clients.", actions: ["Fiche Google complète : menu, photos, horaires, catégories", "Page web du menu avec réservation par WhatsApp", "Méthode simple de collecte d'avis", "Suivi des appels et demandes d'itinéraire"], kpi: "Indicateurs : vues de la fiche, appels, itinéraires, réservations WhatsApp." },
  { title: "Boutique en ligne : vendre avec Mobile Money", ctx: "Une boutique qui vend par réseaux sociaux et souhaite un canal de vente durable.", actions: ["Boutique rapide sur mobile avec paiement Mobile Money", "Fiches produits optimisées pour Google", "Flux Google Merchant Center selon éligibilité", "Pages par ville livrée"], kpi: "Indicateurs : visites depuis Google, commandes, panier moyen." },
  { title: "Cabinet de services : recevoir des demandes de devis", ctx: "Un cabinet qui travaille par recommandation et veut capter des demandes qualifiées.", actions: ["Pages par service avec preuves et FAQ", "Fiche Maps vérifiée et zone de service", "Articles sur les questions fréquentes des clients", "Formulaire de devis et suivi Search Console"], kpi: "Indicateurs : positions, clics, demandes de devis." },
];

export default function Page() {
  return (
    <>
      <Crumbs items={[{ name: "Réalisations", path: "/realisations" }]} />
      <PageHero crumb="Réalisations" title="Comment je travaille, sur trois cas types" intro="Ces scénarios illustrent ma méthode : ce sont des exemples de démarche, pas des résultats clients publiés. Les études de cas réelles seront ajoutées avec l'accord des clients." />
      <section className="mx-auto max-w-7xl px-4 py-16">
        <ul className="grid gap-6 lg:grid-cols-3">
          {CASES.map((c, i) => (
            <li key={c.title} className={`${["bg-white shadow-xl shadow-slate-300/50", "bg-sand", "bg-sage"][i]} rounded-xl p-8`}>
              <p className="inline-block rounded-full bg-ink/10 px-3 py-1 text-xs font-medium">Scénario illustratif</p>
              <h2 className="mt-4 text-2xl font-medium text-ink">{c.title}</h2>
              <p className="mt-3 text-slate-700">{c.ctx}</p>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-sm text-slate-800">{c.actions.map((a) => <li key={a}>{a}</li>)}</ul>
              <p className="mt-5 text-sm font-medium text-ink">{c.kpi}</p>
            </li>
          ))}
        </ul>
        <section className="mt-16" aria-labelledby="calendrier">
          <h2 id="calendrier" className="text-3xl font-normal text-ink">À quoi ressemble un accompagnement dans le temps</h2>
          <p className="mt-3 max-w-3xl text-slate-700">Repères indicatifs : les délais varient selon le secteur, la concurrence et l'état de départ. Aucun résultat n'est garanti.</p>
          <ol className="mt-8 grid gap-6 md:grid-cols-4">
            {[["Premières semaines", "Cadrage, audit, corrections techniques urgentes, fiche Google complétée et vérifiée."], ["Premier mois", "Pages et contenus prioritaires publiés, suivi Search Console et mesure des appels en place."], ["Deuxième et troisième mois", "Premiers mouvements de positions, avis collectés, ajustement des titres et des contenus."], ["Au-delà", "Consolidation, nouveaux contenus, extension à d'autres quartiers, villes ou produits."]].map(([t, d]) => (<li key={t} className="rounded-xl bg-white p-6 shadow-xl shadow-slate-300/50"><h3 className="font-medium text-ink">{t}</h3><p className="mt-2 text-sm text-slate-700">{d}</p></li>))}
          </ol>
        </section>
        <section className="mt-16" aria-labelledby="indicateurs">
          <h2 id="indicateurs" className="text-3xl font-normal text-ink">Les indicateurs que je suis avec vous</h2>
          <ul className="mt-6 grid gap-4 text-slate-700 sm:grid-cols-2 lg:grid-cols-3">
            {[["Positions et clics", "Requêtes sur lesquelles vous apparaissez et nombre de visites depuis Google, via Search Console."], ["Appels et itinéraires", "Actions réalisées depuis votre fiche Google Business Profile."], ["Messages WhatsApp", "Clics vers votre numéro depuis le site et la fiche."], ["Demandes de devis", "Formulaires remplis et leur provenance."], ["Commandes en ligne", "Ventes générées par le site ou la boutique et panier moyen."], ["Avis clients", "Nombre, note moyenne et réponses apportées."]].map(([t, d]) => (<li key={t} className="rounded-xl border border-slate-200 p-5"><h3 className="font-medium text-ink">{t}</h3><p className="mt-1 text-sm">{d}</p></li>))}
          </ul>
        </section>
        <div className="mt-14 rounded-xl bg-ink p-10 text-white">
          <h2 className="text-3xl font-light">Votre projet pourrait être le prochain</h2>
          <p className="mt-3 max-w-2xl text-slate-300">Je démarre chaque collaboration par un audit de votre visibilité actuelle.</p>
          <Link href="/contact" className="mt-6 inline-flex rounded-full bg-white px-7 py-3.5 text-sm font-medium text-ink">Demander un devis</Link>
        </div>
        <p className="mt-6 text-sm text-slate-500">Voir aussi : <Link href="/tarifs" className="underline">les formules</Link> · <Link href="/blog" className="underline">le blog</Link></p>
      </section>
      <Faq items={[
        ["Ces exemples sont-ils de vrais clients ?", "Non, ce sont des scénarios types qui illustrent ma méthode. Je ne publie pas de résultats clients sans leur accord."],
        ["Quels résultats puis-je espérer ?", "Cela dépend de votre secteur, de la concurrence et de votre point de départ. Je m'engage sur la méthode et le suivi, pas sur une position précise."],
        ["Combien de temps avant de voir les premiers effets ?", "Souvent quelques semaines pour une fiche Google bien complétée, plusieurs mois pour des requêtes très disputées sur un site."],
        ["Puis-je voir un rapport type ?", "Oui, je peux vous présenter un exemple de rapport mensuel lors de notre premier échange."],
      ]} />
    </>
  );
}
