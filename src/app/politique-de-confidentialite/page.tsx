import type { Metadata } from "next";
import { PageHero, PROSE } from "@/components/templates/PageShell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: { absolute: "Politique de confidentialité et cookies" }, description: "Données collectées par le formulaire de contact, cookies de mesure d'audience, durée de conservation et vos droits d'accès, rectification et suppression.", alternates: { canonical: "/politique-de-confidentialite" } };

export default function Page() {
  return (
    <>
      <PageHero crumb="Confidentialité" title="Politique de confidentialité" />
      <div className={`mx-auto max-w-3xl px-4 py-14 ${PROSE}`}>
        <h2 className="!mt-0">Données collectées</h2>
        <p>Lorsque vous utilisez le formulaire de contact, vous renseignez votre nom, votre e-mail, éventuellement votre téléphone et votre message. Ces données servent uniquement à répondre à votre demande de devis ou d'information.</p>
        <p>Le formulaire prépare votre message et l'envoie via WhatsApp ou votre messagerie : le contenu est transmis par ces services selon leurs propres conditions.</p>
        <h2>Cookies et mesure d'audience</h2>
        <p>Des outils de mesure (Google Analytics, Google Tag Manager) ne sont activés qu'avec votre accord, via la bannière affichée à votre première visite. Vous pouvez modifier votre choix à tout moment en effaçant les données du site dans votre navigateur.</p>
        <h2>Durée de conservation</h2>
        <p>Les échanges liés à une demande sont conservés le temps nécessaire au suivi commercial, puis supprimés.</p>
        <h2>Vos droits</h2>
        <p>Vous pouvez demander l'accès, la rectification ou la suppression de vos données en écrivant à <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
        <h2>Hébergement</h2>
        <p>Le site est hébergé par Vercel Inc. (États-Unis), qui peut traiter des données techniques de connexion (adresse IP, journaux).</p>
      </div>
    </>
  );
}
