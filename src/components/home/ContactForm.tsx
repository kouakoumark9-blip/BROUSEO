"use client";
import { useState } from "react";
import { SERVICES, SITE, whatsappLink } from "@/lib/site";

const inp = "w-full rounded-xl border border-slate-300 p-3 outline-none focus:border-ink";

export function ContactForm() {
  const [done, setDone] = useState<string | null>(null);
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = `Bonjour Brou SEO,\nNom : ${f.get("nom")}\nTéléphone : ${f.get("tel") || "-"}\nEmail : ${f.get("email")}\nBesoin : ${f.get("besoin")}\n\n${f.get("message")}`;
    setDone(msg);
    window.open(whatsappLink(msg), "_blank", "noopener");
  }
  if (done) {
    const mail = `mailto:${SITE.email}?subject=${encodeURIComponent("Demande de devis")}&body=${encodeURIComponent(done)}`;
    return (
      <div className="rounded-3xl bg-white p-6 shadow-lg" role="status">
        <h3 className="text-lg font-medium text-ink">Votre message est prêt</h3>
        <p className="mt-2 text-slate-700">WhatsApp s'ouvre avec votre demande : il suffit de l'envoyer. Si rien ne s'ouvre, vous pouvez aussi m'écrire par e-mail.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href={whatsappLink(done)} className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white">Ouvrir WhatsApp</a>
          <a href={mail} className="rounded-full border border-ink px-6 py-3 text-sm font-medium text-ink">Envoyer par e-mail</a>
        </div>
      </div>
    );
  }
  return (
    <form onSubmit={onSubmit} className="space-y-3 rounded-3xl bg-white p-6 shadow-lg">
      <h3 className="text-lg font-medium text-ink">Demandez votre devis gratuit</h3>
      <input required name="nom" placeholder="Nom complet" autoComplete="name" className={inp} />
      <input required type="email" name="email" placeholder="E-mail" autoComplete="email" className={inp} />
      <input name="tel" placeholder="Téléphone / WhatsApp" autoComplete="tel" className={inp} />
      <select name="besoin" className={inp} defaultValue={SERVICES[0].title}>
        {SERVICES.map((s) => <option key={s.slug}>{s.title}</option>)}
      </select>
      <textarea required name="message" rows={4} placeholder="Décrivez votre activité et votre objectif" className={inp} />
      <label className="flex items-start gap-2 text-xs text-slate-600">
        <input required type="checkbox" className="mt-0.5" />
        <span>J'accepte que ces informations soient utilisées pour répondre à ma demande, conformément à la <a href="/politique-de-confidentialite" className="underline">politique de confidentialité</a>.</span>
      </label>
      <button className="w-full rounded-full bg-ink py-3.5 text-sm font-medium text-white hover:bg-black">Envoyer ma demande</button>
      <p className="text-xs text-slate-500">Votre demande est envoyée via WhatsApp ou e-mail. Réponse sous 24 h ouvrées.</p>
    </form>
  );
}
