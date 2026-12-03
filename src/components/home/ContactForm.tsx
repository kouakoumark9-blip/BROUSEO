"use client";
import { useState } from "react";
export function ContactForm() {
  const [sent, setSent] = useState(false);
  return sent ? (
    <p className="rounded-2xl bg-green-50 p-6 text-green-800">Merci ! Nous vous répondons sous 24 h.</p>
  ) : (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-3 rounded-3xl bg-white p-6 shadow-lg">
      <h3 className="text-lg font-medium">Envoyez-nous un message</h3>
      <input required name="nom" placeholder="Nom complet" className="w-full rounded-xl border border-slate-300 p-3 outline-none focus:border-ink" />
      <input required type="email" name="email" placeholder="Email" className="w-full rounded-xl border border-slate-300 p-3 outline-none focus:border-ink" />
      <input name="tel" placeholder="Téléphone" className="w-full rounded-xl border border-slate-300 p-3 outline-none focus:border-ink" />
      <textarea required name="message" rows={4} placeholder="Votre message" className="w-full rounded-xl border border-slate-300 p-3 outline-none focus:border-ink" />
      <button className="w-full rounded-full bg-ink py-3.5 text-sm font-medium text-white hover:bg-black">Envoyer →</button>
    </form>
  );
}
