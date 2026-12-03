import Link from "next/link";
import { Icon } from "./Icon";
import { PILL_DARK, PILL_LINE, PILL_LIGHT } from "./pills";
export function Button({ href, children, variant = "primary", className = "" }: { href: string; children: React.ReactNode; variant?: "primary" | "outline" | "white"; className?: string }) {
  const v = { primary: PILL_DARK, outline: PILL_LINE, white: PILL_LIGHT }[variant];
  return (
    <Link href={href} className={`${v} ${className}`}>
      {children} {variant === "primary" && <Icon name="arrow" className="w-4 h-4" />}
    </Link>
  );
}
