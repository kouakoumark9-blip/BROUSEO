import Link from "next/link";
import { Logo } from "../ui/Logo";
import { SERVICES, SITE, whatsappLink } from "@/lib/site";

const VILLES = [["abidjan","Abidjan"],["yamoussoukro","Yamoussoukro"],["bouake","Bouaké"],["san-pedro","San-Pédro"],["korhogo","Korhogo"],["daloa","Daloa"]];
const PAYS = [["senegal","Sénégal"],["mali","Mali"],["burkina-faso","Burkina Faso"],["togo","Togo"],["benin","Bénin"],["ghana","Ghana"]];
const RESSOURCES = [["/realisations","Réalisations"],["/tarifs","Tarifs"],["/blog","Blog"],["/contact","Contact"]];

export function Footer() {
  return (
    <footer className="bg-slate-50 text-slate-700">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-8">
          <Logo />
          <a href={whatsappLink()} className="rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white">Écrire sur WhatsApp</a>
        </div>
        <div className="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-5">
          <div><h3 className="mb-3 font-semibold text-slate-900">Services</h3><ul className="space-y-2 text-sm">{SERVICES.map(s=><li key={s.slug}><Link href={`/${s.slug}`} className="hover:text-brand">{s.title.replace(/ \(.*\)/,"")}</Link></li>)}</ul></div>
          <div><h3 className="mb-3 font-semibold text-slate-900">Côte d'Ivoire</h3><ul className="space-y-2 text-sm">{VILLES.map(([s,l])=><li key={s}><Link href={`/referencement-google/${s}`} className="hover:text-brand">SEO à {l}</Link></li>)}</ul></div>
          <div><h3 className="mb-3 font-semibold text-slate-900">Afrique de l'Ouest</h3><ul className="space-y-2 text-sm">{PAYS.map(([s,l])=><li key={s}><Link href={`/pays/${s}`} className="hover:text-brand">SEO {l}</Link></li>)}</ul></div>
          <div><h3 className="mb-3 font-semibold text-slate-900">Ressources</h3><ul className="space-y-2 text-sm">{RESSOURCES.map(([h,l])=><li key={h}><Link href={h} className="hover:text-brand">{l}</Link></li>)}</ul></div>
          <div><h3 className="mb-3 font-semibold text-slate-900">Contact</h3><p className="text-sm">{SITE.email}<br />{SITE.phone}<br />Abidjan, Côte d'Ivoire</p></div>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200 pt-6 text-sm">
          <span>© {new Date().getFullYear()} Brou SEO · Consultant SEO Freelance &amp; E-commerce</span>
          <Link href="/mentions-legales" className="hover:text-brand">Mentions légales</Link>
          <Link href="/politique-de-confidentialite" className="hover:text-brand">Confidentialité</Link>
          <Link href="/plan-du-site" className="hover:text-brand">Plan du site</Link>
        </div>
      </div>
    </footer>
  );
}
