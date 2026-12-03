"use client";
import { useState } from "react";
import type { Card } from "@/data/services";
import { Icon } from "@/components/ui/Icon";

const TABS = [
  { id: "commerce", label: "Commerce", icon: "cart", title: "Vendez plus grâce aux recherches locales" },
  { id: "services", label: "Services", icon: "users", title: "Recevez des demandes de devis sérieuses" },
  { id: "restaurants", label: "Restaurants", icon: "pin", title: "Remplissez votre salle grâce à Google" },
];
const BARS = ["bg-brand", "bg-orange-500", "bg-emerald-500"];

export function SectorTabs({ cards, ctaHref }: { cards: Card[]; ctaHref: string }) {
  const [tab, setTab] = useState(TABS[0].id);
  const current = TABS.find((t) => t.id === tab)!;
  return (
    <div>
      <div role="tablist" className="flex flex-wrap gap-6 border-b border-white/15">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
            className={`-mb-px flex items-center gap-2 border-b-2 pb-3 text-sm font-semibold transition ${tab === t.id ? "border-orange-400 text-white" : "border-transparent text-slate-300 hover:text-white"}`}>
            <Icon name={t.icon} className="w-5 h-5" /> {t.label}
          </button>
        ))}
      </div>
      <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 className="max-w-2xl text-3xl font-bold text-white sm:text-4xl">{current.title}</h2>
        <a href={ctaHref} className="inline-block shrink-0 rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-400">Solutions pour {current.label.toLowerCase()}</a>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {cards.map((c, i) => (
          <article key={c.title} className="flex flex-col overflow-hidden rounded-2xl bg-white text-slate-900 shadow-lg">
            <div className={`h-1.5 ${BARS[i % 3]}`} />
            {c.img && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={c.img.src} alt={c.img.alt} width={1672} height={941} loading="lazy" className="aspect-video w-full object-cover" />
            )}
            <div className="p-6">
              <h3 className="text-xl font-semibold leading-snug">{c.title}</h3>
              <p className="mt-2 text-slate-600">{c.text}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
