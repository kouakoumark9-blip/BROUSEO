"use client";
import Link from "next/link";
import { Logo } from "../ui/Logo";
import { Icon } from "../ui/Icon";
import { NAV, SERVICES } from "@/lib/site";

export const ZONES = [
  { href: "/referencement-google/abidjan", label: "Abidjan" },
  { href: "/referencement-google/yamoussoukro", label: "Yamoussoukro" },
  { href: "/referencement-google/bouake", label: "Bouaké" },
  { href: "/pays/senegal", label: "Sénégal" },
  { href: "/pays/mali", label: "Mali" },
  { href: "/pays/burkina-faso", label: "Burkina Faso" },
  { href: "/referencement-google", label: "Toutes les villes" },
  { href: "/pays", label: "Tous les pays" },
];

function Dropdown({ label, items }: { label: string; items: { href: string; label: string }[] }) {
  return (
    <div className="relative group">
      <button className="flex items-center gap-1 hover:text-brand" aria-haspopup="true">{label} <span aria-hidden>▾</span></button>
      <div className="invisible group-hover:visible group-focus-within:visible absolute left-0 top-full pt-3 w-72 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition">
        <ul className="rounded-xl bg-white p-2 shadow-xl ring-1 ring-slate-200">
          {items.map((i) => (
            <li key={i.href}><Link href={i.href} className="block rounded-xl px-3 py-2 text-sm hover:bg-slate-50 hover:text-brand">{i.label}</Link></li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Header() {
  const services = SERVICES.map((s) => ({ href: `/${s.slug}`, label: s.title.replace(/ \(.*\)/, "") }));
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 lg:py-4">
        <Logo />
        <nav className="hidden lg:flex items-center gap-7 text-base xl:gap-9 xl:text-lg" aria-label="Navigation principale">
          <Link href="/" className="hover:text-brand">Accueil</Link>
          <Dropdown label="Services" items={services} />
          <Dropdown label="Zones d'intervention" items={ZONES} />
          {NAV.slice(1).map((n) => <Link key={n.href} href={n.href} className="hover:text-brand">{n.label}</Link>)}
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-ink px-7 py-3.5 font-medium hover:bg-ink hover:text-white">Demander un devis <Icon name="whatsapp" className="w-5 h-5" /></Link>
        </nav>
      </div>
    </header>
  );
}
