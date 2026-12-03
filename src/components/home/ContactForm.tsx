"use client";
import { useState } from "react";
export function ContactForm() {
  const [sent, setSent] = useState(false);
  return sent ? (
    <p className="rounded-2xl bg-green-50 p-6 text-green-800">Merci ! Nous vous répondons sous 24 h.</p>
  ) : (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-3 rounded-2xl bg-white p-6 shadow-lg">
      <h3 className="text-lg font-bold">Envoyez-nous un message</h3>
      <input required name="nom" placeholder="Nom complet" className="w-full rounded-lg border p-3" />
      <input required type="email" name="email" placeholder="Email" className="w-full rounded-lg border p-3" />
      <input name="tel" placeholder="Téléphone" className="w-full rounded-lg border p-3" />
      <textarea required name="message" rows={4} placeholder="Votre message" className="w-full rounded-lg border p-3" />
      <button className="w-full rounded-full bg-accent py-3 font-semibold text-white hover:bg-orange-600">Envoyer →</button>
    </form>
  );
}
