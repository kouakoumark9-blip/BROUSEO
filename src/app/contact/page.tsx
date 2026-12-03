import type { Metadata } from "next";
import { PageHero, Crumbs } from "@/components/templates/PageShell";
import { ContactForm } from "@/components/home/ContactForm";
import { SITE, whatsappLink } from "@/lib/site";
import { PILL_LINE } from "@/components/ui/pills";

export const metadata: Metadata = {
  title: { absolute: "Contact et devis consultant SEO à Abidjan" },
  description: "Demandez un devis à un consultant SEO freelance à Abidjan : référencement Google, site web, Google Maps ou Google Ads. Réponse sous 24 h.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <>
      <Crumbs items={[{ name: "Contact", path: "/contact" }]} />
      <PageHero crumb="Contact" title="Parlons de votre projet" intro="Décrivez votre activité et votre objectif : je vous réponds sous 24 h ouvrées avec une première analyse et un devis détaillé." />
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 className="text-2xl font-medium text-ink">Coordonnées</h2>
          <dl className="mt-6 space-y-5 text-slate-700">
            <div><dt className="text-sm text-slate-500">Téléphone / WhatsApp</dt><dd className="text-lg text-ink">{SITE.phone}</dd></div>
            <div><dt className="text-sm text-slate-500">E-mail</dt><dd className="text-lg"><a href={`mailto:${SITE.email}`} className="underline">{SITE.email}</a></dd></div>
            <div><dt className="text-sm text-slate-500">Basé à</dt><dd className="text-lg text-ink">Abidjan, Côte d'Ivoire</dd></div>
            <div><dt className="text-sm text-slate-500">Zone d'intervention</dt><dd className="text-lg text-ink">Côte d'Ivoire et Afrique de l'Ouest, à distance</dd></div>
            <div><dt className="text-sm text-slate-500">Disponibilité</dt><dd className="text-lg text-ink">Du lundi au vendredi, réponse sous 24 h ouvrées</dd></div>
          </dl>
          <a href={whatsappLink()} className={`${PILL_LINE} mt-8`}>Écrire sur WhatsApp</a>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
