import Link from "next/link";
import { Logo } from "../ui/Logo";
import { SERVICES, SITE, whatsappLink } from "@/lib/site";
import { PILL_LIGHT, PILL_LINE } from "../ui/pills";

const VILLES = [["abidjan","Abidjan"],["yamoussoukro","Yamoussoukro"],["bouake","Bouaké"],["san-pedro","San-Pédro"],["korhogo","Korhogo"],["daloa","Daloa"]];
const PAYS = [["senegal","Sénégal"],["mali","Mali"],["burkina-faso","Burkina Faso"],["togo","Togo"],["benin","Bénin"],["cameroun","Cameroun"],["rdc","RDC"]];
const RESSOURCES = [["/realisations","Réalisations"],["/a-propos","À propos"],["/freelance","Freelance"],["/pays","Pays couverts"],["/blog","Blog SEO"],["/tarifs","Tarifs"],["/contact","Contact"]];

export function Footer() {
  return (
    <footer className="bg-ink text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Logo light />
            <p className="mt-6 text-sm leading-relaxed">Abidjan, Côte d'Ivoire<br />Interventions à distance dans toute l'Afrique de l'Ouest</p>
            <p className="mt-6 text-2xl font-light text-white">{SITE.phone}</p>
            <a href={`mailto:${SITE.email}`} className="text-sm underline">{SITE.email}</a>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className={PILL_LIGHT}>Demander un devis</Link>
              <a href={whatsappLink()} className={`${PILL_LINE} !border-white !text-white hover:!bg-white hover:!text-ink`}>WhatsApp</a>
            </div>
          </div>
          <div className="grid gap-8 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div><h3 className="mb-4 font-medium text-white">Services</h3><ul className="space-y-2">{SERVICES.map(s=><li key={s.slug}><Link href={`/${s.slug}`} className="hover:text-white">{s.title.replace(/ \(.*\)/,"")}</Link></li>)}</ul></div>
            <div><h3 className="mb-4 font-medium text-white">Côte d'Ivoire</h3><ul className="space-y-2">{VILLES.map(([s,l])=><li key={s}><Link href={`/referencement-google/${s}`} className="hover:text-white">SEO à {l}</Link></li>)}</ul></div>
            <div><h3 className="mb-4 font-medium text-white">Afrique de l'Ouest</h3><ul className="space-y-2">{PAYS.map(([s,l])=><li key={s}><Link href={`/pays/${s}`} className="hover:text-white">SEO {l}</Link></li>)}</ul></div>
            <div><h3 className="mb-4 font-medium text-white">Ressources</h3><ul className="space-y-2">{RESSOURCES.map(([h,l])=><li key={h}><Link href={h} className="hover:text-white">{l}</Link></li>)}</ul></div>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-6 text-sm">
          <span>© {new Date().getFullYear()} Brou SEO · Consultant SEO Freelance &amp; E-commerce</span>
          <Link href="/mentions-legales" className="hover:text-white">Mentions légales</Link>
          <Link href="/politique-de-confidentialite" className="hover:text-white">Confidentialité</Link>
          <Link href="/plan-du-site" className="hover:text-white">Plan du site</Link>
        </div>
      </div>
    </footer>
  );
}
