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
        <ul className="rounded-2xl bg-white p-2 shadow-xl ring-1 ring-slate-100">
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
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Logo />
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium" aria-label="Navigation principale">
          <Link href="/" className="text-brand border-b-2 border-brand pb-1">Accueil</Link>
          <Dropdown label="Services" items={services} />
          <Dropdown label="Zones d'intervention" items={ZONES} />
          {NAV.slice(1).map((n) => <Link key={n.href} href={n.href} className="hover:text-brand">{n.label}</Link>)}
          <Link href="/contact" className="rounded-full bg-accent px-5 py-2.5 font-semibold text-white hover:bg-orange-600">Devis gratuit →</Link>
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
          <Link href="/contact" onClick={() => setOpen(false)} className="block rounded-full bg-accent py-3 text-center font-semibold text-white">Devis gratuit</Link>
        </nav>
      )}
    </header>
  );
}
