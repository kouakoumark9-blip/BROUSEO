"use client";
import { useEffect, useState } from "react";
import Script from "next/script";

const KEY = "brouseo-consent";

export function Analytics({ gtm, ga4 }: { gtm?: string; ga4?: string }) {
  const [c, setC] = useState<string | null | undefined>(undefined);
  useEffect(() => { setC(localStorage.getItem(KEY)); }, []);
  if (!gtm && !ga4) return null;
  const set = (v: string) => { localStorage.setItem(KEY, v); setC(v); };
  return (
    <>
      {c === "granted" && gtm && <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');`}</Script>}
      {c === "granted" && ga4 && (<>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4}`} strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga4}');`}</Script>
      </>)}
      {c === null && (
        <div role="dialog" aria-label="Cookies" className="fixed inset-x-3 bottom-[4.5rem] lg:bottom-3 z-[60] mx-auto max-w-xl rounded-2xl bg-ink p-5 text-sm text-white shadow-2xl">
          <p>J'utilise des cookies de mesure d'audience pour améliorer le site. Vous pouvez les refuser. <a href="/politique-de-confidentialite" className="underline">En savoir plus</a></p>
          <div className="mt-3 flex gap-3">
            <button onClick={() => set("granted")} className="rounded-full bg-white px-5 py-2 font-medium text-ink">Accepter</button>
            <button onClick={() => set("denied")} className="rounded-full border border-white/50 px-5 py-2">Refuser</button>
          </div>
        </div>
      )}
    </>
  );
}
