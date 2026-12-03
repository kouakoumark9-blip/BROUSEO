import type { Metadata } from "next";
import { PageHero, PROSE } from "@/components/templates/PageShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: { absolute: "Mentions légales | Consultant SEO à Abidjan" }, description: "Mentions légales : éditeur, hébergeur, propriété intellectuelle et responsabilité du site de ce consultant SEO freelance basé à Abidjan, Côte d'Ivoire.", alternates: { canonical: "/mentions-legales" } };

export default function Page() {
  return (
    <>
      <PageHero crumb="Mentions légales" title="Mentions légales" />
      <div className={`mx-auto max-w-3xl px-4 py-14 ${PROSE}`}>
        <h2 className="!mt-0">Éditeur du site</h2>
        <p>{SITE.name}, activité de consultant SEO freelance exercée à Abidjan, Côte d'Ivoire.<br />E-mail : {SITE.email}<br />Téléphone : {SITE.phone}</p>
        <p>Directeur de la publication : Brou. Les informations d'immatriculation (RCCM / numéro d'identification) seront précisées dès leur communication.</p>
        <h2>Hébergement</h2>
        <p>Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.</p>
        <h2>Propriété intellectuelle</h2>
        <p>Les textes, images et éléments graphiques du site sont protégés. Toute reproduction sans autorisation écrite est interdite.</p>
        <h2>Responsabilité</h2>
        <p>Les contenus ont une valeur informative. Les résultats en référencement dépendent de nombreux facteurs, notamment les algorithmes de Google, et ne peuvent être garantis.</p>
        <h2>Données personnelles</h2>
        <p>Voir la <a href="/politique-de-confidentialite">politique de confidentialité</a>.</p>
      </div>
    </>
  );
}
