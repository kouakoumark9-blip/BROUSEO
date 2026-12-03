"use client";
import Link from "next/link";
import { useState } from "react";
import { Logo } from "../ui/Logo";
import { Icon } from "../ui/Icon";
import { NAV, SERVICES } from "@/lib/site";

const ZONES = [
  { href: "/referencement-google/abidjan", label: "Abidjan" },
  { href: "/referencement-google/yamoussoukro", label: "Yamoussoukro" },
  { href: "/referencement-google/bouake", label: "Bouaké" },
  { href: "/pays/senegal", label: "Sénégal" },
  { href: "/pays/mali", label: "Mali" },
  { href: "/pays/burkina-faso", label: "Burkina Faso" },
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
  const [open, setOpen] = useState(false);
  const services = SERVICES.map((s) => ({ href: `/${s.slug}`, label: s.title.replace(/ \(.*\)/, "") }));
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5">
        <Logo />
        <nav className="hidden lg:flex items-center gap-7 text-sm" aria-label="Navigation principale">
          <Link href="/" className="hover:text-brand">Accueil</Link>
          <Dropdown label="Services" items={services} />
          <Dropdown label="Zones d'intervention" items={ZONES} />
          {NAV.slice(1).map((n) => <Link key={n.href} href={n.href} className="hover:text-brand">{n.label}</Link>)}
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-ink px-6 py-2.5 font-medium hover:bg-ink hover:text-white">Demander un devis <Icon name="whatsapp" className="w-4 h-4" /></Link>
        </nav>
        <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
      {open && (
        <nav className="lg:hidden border-t bg-white px-4 pb-5" aria-label="Menu mobile">
          <ul className="flex flex-col gap-1 py-3 text-base font-medium">
            {[...NAV, ...services.map((s) => ({ ...s })), ...ZONES].map((n) => (
              <li key={n.href}><Link onClick={() => setOpen(false)} href={n.href} className="block rounded-lg px-3 py-2 hover:bg-slate-50">{n.label}</Link></li>
            ))}
          </ul>
          <Link href="/contact" onClick={() => setOpen(false)} className="block rounded-full bg-ink py-3 text-center font-medium text-white">Demander un devis</Link>
        </nav>
      )}
    </header>
  );
}
