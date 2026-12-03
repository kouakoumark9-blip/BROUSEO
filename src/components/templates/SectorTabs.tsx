"use client";
import { useState } from "react";
import type { Card } from "@/data/services";
import { Icon } from "@/components/ui/Icon";

const TABS = [
  { id: "commerce", label: "Commerce", icon: "cart", title: "Générez des ventes grâce aux recherches en ligne" },
  { id: "services", label: "Services", icon: "users", title: "Recevez plus de demandes de clients qualifiés" },
  { id: "restaurants", label: "Restaurants", icon: "pin", title: "Remplissez vos tables grâce à Google" },
];
const COLORS = ["bg-sky-300", "bg-amber-300", "bg-emerald-300"];

export function SectorTabs({ cards, ctaHref }: { cards: Card[]; ctaHref: string }) {
  const [tab, setTab] = useState(TABS[0].id);
  const current = TABS.find((t) => t.id === tab)!;
  return (
    <div>
      <div role="tablist" className="mx-auto flex w-fit gap-1 rounded-full bg-white/10 p-1.5">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
            className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${tab === t.id ? "bg-white/15 text-white" : "text-slate-300 hover:text-white"}`}>
            <Icon name={t.icon} className="w-5 h-5" /> {t.label}
          </button>
        ))}
      </div>
      <h2 className="mx-auto mt-10 max-w-4xl text-center text-3xl font-bold text-white sm:text-5xl">{current.title}</h2>
      <div className="mt-8 text-center">
        <a href={ctaHref} className="inline-block rounded-full bg-blue-600 px-7 py-3 font-semibold text-white hover:bg-blue-500">Découvrir les solutions pour {current.label.toLowerCase()}</a>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {cards.map((c, i) => (
          <article key={c.title} className={`${COLORS[i % 3]} flex min-h-72 flex-col rounded-[2rem] p-7 text-slate-900`}>
            {c.img && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={c.img.src} alt={c.img.alt} width={1672} height={941} loading="lazy" className="mb-5 aspect-video w-full rounded-3xl object-cover" />
            )}
            <h3 className="text-2xl font-semibold leading-snug">{c.title}</h3>
            <p className="mt-3 text-slate-800">{c.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
