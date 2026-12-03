import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, Crumbs, PROSE } from "@/components/templates/PageShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { POSTS, getPost } from "@/data/blog";
import { SITE } from "@/lib/site";
import { PILL_DARK } from "@/components/ui/pills";

export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return { title: { absolute: `${p.title} | Brou SEO`.length <= 60 ? `${p.title} | Brou SEO` : p.title }, description: p.desc, alternates: { canonical: `/blog/${p.slug}` }, openGraph: { type: "article", title: p.title, description: p.desc, publishedTime: p.date } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const others = POSTS.filter((x) => x.slug !== p.slug);
  return (
    <>
      <Crumbs items={[{ name: "Blog", path: "/blog" }, { name: p.title, path: `/blog/${p.slug}` }]} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.desc, datePublished: p.date, dateModified: p.date, inLanguage: "fr", author: { "@type": "Person", name: "Brou" }, publisher: { "@type": "Organization", name: SITE.name, url: SITE.url }, mainEntityOfPage: `${SITE.url}/blog/${p.slug}` }} />
      <PageHero crumb="Blog" title={p.title} intro={`${new Date(p.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })} · ${p.read} de lecture`} />
      <article className={`mx-auto max-w-3xl px-4 py-14 ${PROSE}`}>
        <p className="!mt-0 rounded-xl bg-sand p-5 text-lg"><strong>En bref : </strong>{p.desc}</p>
        {p.body.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.p.map((t) => <p key={t}>{t}</p>)}
            {s.ul && <ul>{s.ul.map((t) => <li key={t}>{t}</li>)}</ul>}
          </section>
        ))}
        <div className="mt-12 rounded-xl bg-sand p-8 not-prose">
          <h2 className="!mt-0 text-2xl font-medium text-ink">Besoin d'aide pour l'appliquer ?</h2>
          <p className="mt-2 text-slate-700">Je démarre par un audit de votre visibilité pour cadrer le projet.</p>
          <Link href="/contact" className={`${PILL_DARK} mt-5 !no-underline`}>Demander un devis</Link>
        </div>
        <h2>À lire aussi</h2>
        <ul>{others.map((o) => <li key={o.slug}><Link href={`/blog/${o.slug}`}>{o.title}</Link></li>)}</ul>
      </article>
    </>
  );
}
