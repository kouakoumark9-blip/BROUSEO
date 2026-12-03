import Link from "next/link";
import { Logo } from "../ui/Logo";
import { NAV, SERVICES, SITE } from "@/lib/site";

const VILLES = [["abidjan","Abidjan"],["yamoussoukro","Yamoussoukro"],["bouake","Bouaké"],["san-pedro","San-Pédro"],["korhogo","Korhogo"],["daloa","Daloa"]];
const PAYS = [["senegal","Sénégal"],["mali","Mali"],["burkina-faso","Burkina Faso"],["togo","Togo"],["benin","Bénin"],["ghana","Ghana"]];

export function Footer() {
  return (
    <footer className="bg-brand-dark text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <Logo light />
          <p className="mt-4 text-sm text-slate-300">Dominez Google en Afrique de l'Ouest. Agence SEO basée à Abidjan.</p>
          <p className="mt-4 text-sm">{SITE.email}<br />{SITE.phone}</p>
        </div>
        <div><h3 className="mb-3 font-semibold text-white">Liens rapides</h3><ul className="space-y-2 text-sm">{NAV.map(n=><li key={n.href}><Link href={n.href} className="hover:text-accent">{n.label}</Link></li>)}</ul></div>
        <div><h3 className="mb-3 font-semibold text-white">Services</h3><ul className="space-y-2 text-sm">{SERVICES.map(s=><li key={s.slug}><Link href={`/${s.slug}`} className="hover:text-accent">{s.title.replace(/ \(.*\)/,"")}</Link></li>)}</ul></div>
        <div><h3 className="mb-3 font-semibold text-white">Côte d'Ivoire</h3><ul className="space-y-2 text-sm">{VILLES.map(([s,l])=><li key={s}><Link href={`/referencement-google/${s}`} className="hover:text-accent">SEO à {l}</Link></li>)}</ul></div>
        <div><h3 className="mb-3 font-semibold text-white">Afrique de l'Ouest</h3><ul className="space-y-2 text-sm">{PAYS.map(([s,l])=><li key={s}><Link href={`/pays/${s}`} className="hover:text-accent">SEO {l}</Link></li>)}</ul></div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} SEO Afrique · <Link href="/mentions-legales" className="hover:text-white">Mentions légales</Link> · <Link href="/politique-de-confidentialite" className="hover:text-white">Confidentialité</Link> · <Link href="/plan-du-site" className="hover:text-white">Plan du site</Link>
      </div>
    </footer>
  );
}
