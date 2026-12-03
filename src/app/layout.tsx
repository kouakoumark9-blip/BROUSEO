import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { SITE } from "@/lib/site";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-poppins", display: "swap" });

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
      <body className="font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        {SITE.gtm && <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${SITE.gtm}');`}</Script>}
        {SITE.ga4 && (<>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.ga4}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${SITE.ga4}');`}</Script>
        </>)}
      </body>
    </html>
  );
}
