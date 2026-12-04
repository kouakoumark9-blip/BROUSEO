import Link from "next/link";
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2 font-medium text-3xl lg:text-4xl tracking-tight" aria-label="Brou SEO - Accueil">
      <svg viewBox="0 0 40 40" className="w-12 h-12 lg:w-14 lg:h-14" fill="none" aria-hidden="true">
        <circle cx="17" cy="19" r="10" stroke={light ? "#fff" : "#0B3D91"} strokeWidth="3" />
        <path d="M24 26l9 9" stroke="#FF7A00" strokeWidth="4" strokeLinecap="round" />
        <path d="M10 22l5-5 4 3 8-9M22 11h5v5" stroke="#16A34A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className={light ? "text-white" : "text-ink"}>Brou <span className="text-accent">SEO</span></span>
    </Link>
  );
}
