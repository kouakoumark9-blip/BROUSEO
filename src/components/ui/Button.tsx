import Link from "next/link";
import { Icon } from "./Icon";
export function Button({ href, children, variant = "primary", className = "" }: { href: string; children: React.ReactNode; variant?: "primary" | "outline" | "white"; className?: string }) {
  const v = {
    primary: "bg-accent text-white hover:bg-orange-600",
    outline: "border-2 border-brand text-brand hover:bg-brand hover:text-white",
    white: "bg-white text-brand hover:bg-slate-100",
  }[variant];
  return (
    <Link href={href} className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold shadow-sm transition ${v} ${className}`}>
      {children} {variant === "primary" && <Icon name="arrow" className="w-4 h-4" />}
    </Link>
  );
}
