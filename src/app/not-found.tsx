import Link from "next/link";
import { PILL_DARK, PILL_LINE } from "@/components/ui/pills";

export const metadata = { title: "Page introuvable", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="bg-sand px-4 py-28 text-center">
      <p className="text-sm text-slate-600">Erreur 404</p>
      <h1 className="mt-3 text-4xl font-normal text-ink sm:text-6xl">Cette page n'existe pas</h1>
      <p className="mx-auto mt-5 max-w-xl text-slate-700">Le lien est peut-être incorrect ou la page a été déplacée.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/" className={PILL_DARK}>Retour à l'accueil</Link><Link href="/plan-du-site" className={PILL_LINE}>Plan du site</Link></div>
    </section>
  );
}
