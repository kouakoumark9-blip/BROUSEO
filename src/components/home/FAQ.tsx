export const HOME_FAQ = [
  { q: "Combien de temps pour être en première page de Google ?", a: "En général 3 à 6 mois pour des mots-clés locaux comme « agence SEO Abidjan », selon la concurrence et l'état de votre site." },
  { q: "Travaillez-vous en dehors d'Abidjan ?", a: "Oui, nous accompagnons des entreprises dans toute la Côte d'Ivoire et dans 10 pays d'Afrique de l'Ouest, à distance ou sur place." },
  { q: "Mon site sera-t-il rapide sur mobile avec une connexion lente ?", a: "Oui. Nous concevons des sites légers, mobile first, optimisés pour les Core Web Vitals et les réseaux 3G/4G." },
  { q: "Puis-je payer par Mobile Money ?", a: "Oui, Orange Money, MTN MoMo, Wave et virement sont acceptés." },
  { q: "Comment obtenir un devis ?", a: "Écrivez-moi via le formulaire ou WhatsApp : je réponds sous 24 h ouvrées avec un devis détaillé, adapté à votre projet." },
];
export function FAQ() {
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {HOME_FAQ.map((f) => (
        <details key={f.q} className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
          <summary className="cursor-pointer list-none font-semibold text-slate-900 flex justify-between">{f.q}<span className="text-accent group-open:rotate-45 transition">+</span></summary>
          <p className="mt-3 text-slate-600">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
