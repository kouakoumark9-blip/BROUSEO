import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import { LogoStrip } from "@/components/templates/LogoStrip";
import { Analytics } from "@/components/layout/Analytics";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileNav } from "@/components/layout/MobileNav";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE } from "@/lib/site";

const poppins = DM_Sans({ subsets: ["latin"], weight: ["300", "400", "500", "700"], variable: "--font-poppins", display: "swap" });

export const viewport: Viewport = { themeColor: "#0B3D91" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Brou SEO | Consultant SEO Freelance & E-commerce", template: "%s | Brou SEO" },
  description: "Brou SEO, consultant SEO freelance à Abidjan : référencement Google, e-commerce, sites web et fiche Google Maps pour la Côte d'Ivoire et l'Afrique de l'Ouest.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "fr_CI", siteName: SITE.name, url: SITE.url },
  twitter: { card: "summary_large_image" },
  verification: SITE.gsc ? { google: SITE.gsc } : undefined,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr-CI" className={poppins.variable}>
      <body className="font-sans antialiased pb-14 lg:pb-0">
        <JsonLd data={[
          { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, inLanguage: "fr", publisher: { "@id": `${SITE.url}/#org` } },
          { "@context": "https://schema.org", "@type": "Organization", "@id": `${SITE.url}/#org`, name: SITE.name, url: SITE.url, logo: `${SITE.url}/logo.png`, email: SITE.email, address: { "@type": "PostalAddress", addressLocality: "Abidjan", addressCountry: "CI" }, areaServed: ["Côte d'Ivoire", "Afrique de l'Ouest"], knowsAbout: ["Référencement naturel (SEO)", "SEO local", "Google Business Profile", "Google Search Console", "Google Merchant Center", "Création de sites web"] },
        ]} />
        <Header />
        <main>{children}</main>
        <LogoStrip />
        <Footer />
        <WhatsAppButton />
        <MobileNav />
        <Analytics gtm={SITE.gtm} ga4={SITE.ga4} />
      </body>
    </html>
  );
}
