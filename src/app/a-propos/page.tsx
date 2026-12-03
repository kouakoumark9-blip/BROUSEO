import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Crumbs, PROSE } from "@/components/templates/PageShell";
import { PILL_DARK } from "@/components/ui/pills";
import { LogoStrip } from "@/components/templates/LogoStrip";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: { absolute: "À propos | Consultant SEO freelance à Abidjan" },
  description: "Brou, consultant SEO freelance à Abidjan : méthode, valeurs et façon de travailler pour rendre votre entreprise visible sur Google en Afrique de l'Ouest.",
  alternates: { canonical: "/a-propos" },
};

const VALUES = [
  ["Transparence", "Pas de jargon inutile ni de promesse de position garantie : vous savez ce que je fais et pourquoi."],
  ["Mesure", "Chaque action est suivie avec des indicateurs simples : positions, visites, appels et demandes de devis."],
  ["Mobile d'abord", "En Afrique de l'Ouest, la majorité des recherches se fait sur téléphone. Tout est pensé pour des pages légères."],
  ["Pratiques propres", "Aucune technique à risque : contenus utiles, fiche Google fidèle à la réalité, liens de qualité."],
];

export default function Page() {
  return (
    <>
      <Crumbs items={[{ name: "À propos", path: "/a-propos" }]} />
      <PageHero crumb="À propos" title="Un consultant SEO, un interlocuteur unique" intro="Je m'appelle Brou, consultant SEO freelance basé à Abidjan. J'aide les entreprises ivoiriennes et ouest-africaines à être trouvées sur Google, puis à transformer ces visites en clients." />
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 lg:grid-cols-2">
        <div className={PROSE}>
          <h2 className="!mt-0">Pourquoi je travaille en freelance</h2>
          <p>Travailler seul, c'est vous garantir un interlocuteur direct : celui qui analyse votre situation est aussi celui qui met en œuvre et suit les résultats. Pas d'intermédiaire, pas de dossier qui passe de main en main.</p>
          <p>Mon terrain, c'est le référencement naturel, Google Maps et l'e-commerce, avec une attention particulière aux réalités locales : réseau mobile variable, paiement par Mobile Money, WhatsApp comme canal de contact principal.</p>
          <h2>Ce que je fais</h2>
          <ul>
            <li>Référencement Google (SEO) et SEO local pour les villes de Côte d'Ivoire et d'Afrique de l'Ouest</li>
            <li>Création de sites web rapides et boutiques en ligne avec paiement mobile</li>
            <li>Optimisation de la fiche Google Business Profile et de Google Search Console</li>
            <li>Flux produits Google Merchant Center, selon l'éligibilité de votre pays</li>
            <li>Développement de logiciels sur mesure pour automatiser votre activité</li>
          </ul>
          <p><Link href="/tarifs">Voir les formules</Link> ou <Link href="/contact">demander un devis gratuit</Link>.</p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {VALUES.map(([t, d], i) => (
            <li key={t} className={`${["bg-sand", "bg-sage", "bg-white shadow-xl shadow-slate-300/50", "bg-ink text-white"][i]} rounded-xl p-7`}>
              <Icon name={["check", "chart", "pin", "star"][i]} className="w-7 h-7" />
              <h3 className="mt-8 text-xl font-medium">{t}</h3>
              <p className={`mt-2 text-sm ${i === 3 ? "text-slate-300" : "text-slate-700"}`}>{d}</p>
            </li>
          ))}
        </ul>
      </section>
      <LogoStrip />
      <section className="bg-sand px-4 py-16 text-center">
        <h2 className="mx-auto max-w-2xl text-3xl font-normal text-ink">Un premier échange pour voir si je peux vous aider</h2>
        <Link href="/contact" className={`${PILL_DARK} mt-8`}>Demander un audit gratuit</Link>
      </section>
    </>
  );
}
