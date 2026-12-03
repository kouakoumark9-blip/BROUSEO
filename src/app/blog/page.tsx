import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Crumbs } from "@/components/templates/PageShell";
import { POSTS } from "@/data/blog";

export const metadata: Metadata = {
  title: { absolute: "Blog SEO : conseils référencement Google en Afrique" },
  description: "Guides pratiques de référencement Google, SEO local, Google Search Console et e-commerce pour les entreprises de Côte d'Ivoire et d'Afrique de l'Ouest.",
  alternates: { canonical: "/blog" },
};
const fmt = (d: string) => new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

export default function Page() {
  return (
    <>
      <Crumbs items={[{ name: "Blog", path: "/blog" }]} />
      <PageHero crumb="Blog" title="Conseils SEO pour l'Afrique de l'Ouest" intro="Des guides pratiques pour être mieux visible sur Google et Google Maps." />
      <section className="mx-auto max-w-7xl px-4 py-16">
        <ul className="grid gap-6 md:grid-cols-3">
          {POSTS.map((p, i) => (
            <li key={p.slug} className={`${["bg-white shadow-xl shadow-slate-300/50", "bg-sand", "bg-sage"][i % 3]} rounded-xl p-8`}>
              <p className="text-sm text-slate-600"><time dateTime={p.date}>{fmt(p.date)}</time> · {p.read} de lecture</p>
              <h2 className="mt-3 text-xl font-medium text-ink"><Link href={`/blog/${p.slug}`} className="hover:underline">{p.title}</Link></h2>
              <p className="mt-3 text-sm text-slate-700">{p.desc}</p>
              <Link href={`/blog/${p.slug}`} className="mt-5 inline-block text-sm font-medium text-ink underline">Lire l'article</Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
