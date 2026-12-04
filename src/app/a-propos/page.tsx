import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Crumbs, PROSE, Steps, Faq } from "@/components/templates/PageShell";
import { PILL_DARK } from "@/components/ui/pills";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: { absolute: "À propos : consultant SEO freelance à Abidjan" },
  description: "Découvrez la méthode et les valeurs d'un consultant SEO freelance basé à Abidjan pour rendre votre entreprise visible sur Google en Afrique de l'Ouest.",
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
          <h2>Ma méthode en cinq étapes</h2>
          <ul>
            <li>Échange : comprendre votre activité, vos clients et vos objectifs.</li>
            <li>Analyse : état du site, de la fiche Google et des concurrents locaux.</li>
            <li>Plan d'action : priorités classées par effet attendu et par effort.</li>
            <li>Mise en œuvre : corrections techniques, contenus, fiche Maps, mesure.</li>
            <li>Suivi : indicateurs mensuels clairs et ajustements.</li>
          </ul>
          <h2>Où j'interviens</h2>
          <p>Basé à Abidjan, j'accompagne des entreprises dans toute la Côte d'Ivoire et dans 14 pays francophones d'Afrique de l'Ouest et centrale, à distance, par WhatsApp et visioconférence. Retrouvez les pages dédiées à votre <Link href="/referencement-google">ville</Link> ou à votre <Link href="/pays">pays</Link>.</p>
          <h2>Ce que je ne fais pas</h2>
          <ul>
            <li>Je ne promets pas de position garantie sur Google.</li>
            <li>Je n'achète pas de faux avis ni de liens douteux.</li>
            <li>Je ne publie pas de contenu copié d'ailleurs.</li>
          </ul>
          <p><Link href="/tarifs">Voir les formules</Link> ou <Link href="/contact">demander un devis</Link>.</p>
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
      <Steps title="Comment nous travaillons ensemble au quotidien" intro="Travailler à distance ne veut pas dire travailler dans le flou. Voici le cadre habituel de la collaboration, adapté à votre rythme." items={[
        ["Un canal simple", "WhatsApp pour les échanges rapides, appel ou visioconférence pour les points importants, e-mail pour les documents et les devis."],
        ["Un accès clair à vos outils", "Vous restez propriétaire de votre site, de votre fiche Google et de vos comptes. Je travaille avec des accès délégués que vous pouvez retirer à tout moment."],
        ["Des points réguliers", "Un compte rendu mensuel avec les actions réalisées, les indicateurs et les priorités du mois suivant. Pas de rapport illisible."],
        ["Une décision partagée", "Je vous recommande, vous décidez. Chaque action importante est expliquée avant d'être mise en œuvre."],
      ]} />
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-3xl font-normal text-ink sm:text-4xl">Pour qui je travaille</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            ["Commerces et restaurants", "Boutiques, restaurants, salons, pharmacies et cliniques qui veulent être trouvés près de chez eux sur Google Maps et recevoir plus d'appels."],
            ["Boutiques en ligne", "Vendeurs de produits qui veulent un site rapide, un paiement mobile et une meilleure visibilité sur Google, au-delà des réseaux sociaux."],
            ["Entreprises de services", "Cabinets, agences, artisans et prestataires qui cherchent des demandes de devis qualifiées plutôt que des visites sans suite."],
          ].map(([t, d], i) => (<li key={t} className={`${["bg-sand", "bg-white shadow-xl shadow-slate-300/50", "bg-sage"][i]} rounded-xl p-7`}><h3 className="text-xl font-medium text-ink">{t}</h3><p className="mt-2 text-sm text-slate-700">{d}</p></li>))}
        </ul>
      </section>
      <Faq title="Questions sur mon activité" items={[
        ["Qui est derrière Brou SEO ?", "Je suis Brou, consultant SEO freelance basé à Abidjan. Je réalise moi-même les audits, la mise en œuvre et le suivi, sans sous-traitance cachée."],
        ["Travaillez-vous uniquement en Côte d'Ivoire ?", "Je suis basé à Abidjan et j'accompagne aussi des entreprises dans les autres pays d'Afrique de l'Ouest, à distance, par WhatsApp et visioconférence."],
        ["Pouvez-vous voir des exemples de résultats ?", "Je n'affiche pas de résultats clients sans leur accord. La page Réalisations présente des scénarios types qui illustrent ma méthode ; des études de cas réelles seront ajoutées avec l'accord des clients."],
        ["Quelle est la différence avec une agence ?", "Vous avez un interlocuteur unique qui analyse et met en œuvre lui-même, avec moins d'intermédiaires. En contrepartie, je prends un nombre limité de projets pour garder du temps pour chacun."],
        ["Comment démarrer ?", "Écrivez-moi via le formulaire ou WhatsApp en décrivant votre activité. Je réponds sous 24 h ouvrées avec des questions de cadrage puis un devis détaillé."],
      ]} />
      <section className="bg-sand px-4 py-16 text-center">
        <h2 className="mx-auto max-w-2xl text-3xl font-normal text-ink">Un premier échange pour voir si je peux vous aider</h2>
        <Link href="/contact" className={`${PILL_DARK} mt-8`}>Demander un devis</Link>
      </section>
    </>
  );
}
