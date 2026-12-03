"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Icon } from "../ui/Icon";
import { SERVICES, NAV } from "@/lib/site";
import { ZONES } from "./Header";

type Sheet = "services" | "zones" | "plus" | null;

export function MobileNav() {
  const [sheet, setSheet] = useState<Sheet>(null);
  const path = usePathname();
  useEffect(() => { setSheet(null); }, [path]);
  const services = SERVICES.map((s) => ({ href: `/${s.slug}`, label: s.title.replace(/ \(.*\)/, "") }));
  const plus = NAV.filter((n) => !["/", "/contact"].includes(n.href)).concat([{ href: "/a-propos", label: "À propos" }, { href: "/referencement-google", label: "Toutes les villes" }, { href: "/pays", label: "Tous les pays" }, { href: "/plan-du-site", label: "Plan du site" }]);
  const lists: Record<string, { href: string; label: string }[]> = { services, zones: ZONES, plus };
  const titles: Record<string, string> = { services: "Services", zones: "Zones d'intervention", plus: "Plus" };
  const tab = (key: Exclude<Sheet, null>, label: string, icon: string) => (
    <button onClick={() => setSheet(sheet === key ? null : key)} aria-expanded={sheet === key} className={`flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] ${sheet === key ? "text-ink font-medium" : "text-slate-500"}`}>
      <Icon name={icon} className="h-5 w-5" />{label}
    </button>
  );
  const link = (href: string, label: string, icon: string) => (
    <Link href={href} className={`flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] ${path === href ? "text-ink font-medium" : "text-slate-500"}`}>
      <Icon name={icon} className="h-5 w-5" />{label}
    </Link>
  );
  return (
    <div className="lg:hidden">
      {sheet && <button aria-label="Fermer le menu" onClick={() => setSheet(null)} className="fixed inset-0 z-40 bg-black/40" />}
      {sheet && (
        <nav aria-label={titles[sheet]} className="fixed inset-x-0 bottom-14 z-50 max-h-[65vh] overflow-y-auto rounded-t-2xl bg-white p-4 shadow-2xl">
          <p className="px-3 pb-2 text-sm font-medium text-slate-500">{titles[sheet]}</p>
          <ul>{lists[sheet].map((n) => <li key={n.href}><Link href={n.href} className="block rounded-lg px-3 py-3 text-base font-medium text-ink hover:bg-slate-50">{n.label}</Link></li>)}</ul>
        </nav>
      )}
      <nav aria-label="Navigation mobile" className="fixed inset-x-0 bottom-0 z-50 flex h-14 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)]">
        {link("/", "Accueil", "home")}
        {tab("services", "Services", "globe")}
        {tab("zones", "Zones", "pin")}
        {tab("plus", "Plus", "grid")}
        {link("/contact", "Contact", "mail")}
      </nav>
    </div>
  );
}
