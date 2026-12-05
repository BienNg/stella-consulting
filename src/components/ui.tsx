import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FORM_PATH } from "@/content/site";
import { ArrowRight } from "./Icons";

/** Visible placeholder for an unresolved worksheet item. */
export function Open({ children, block = false }: { children: ReactNode; block?: boolean }) {
  return <span className={block ? "open open--block" : "open"}>{children}</span>;
}

/** The one call-to-action used down the whole page. */
export function Cta({ small = false, label }: { small?: boolean; label: string }) {
  return (
    <Link href={FORM_PATH} className={small ? "cta cta--small" : "cta"}>
      <span>{label}</span>
      <span className="cta__icon" aria-hidden>
        <ArrowRight size={small ? 16 : 18} />
      </span>
    </Link>
  );
}

export function Logo({
  href = "/",
  light = false,
  label = "Stella – trang chủ",
}: {
  href?: string;
  light?: boolean;
  label?: string;
}) {
  return (
    <Link href={href} className="logo" aria-label={label} style={light ? { color: "#fff" } : undefined}>
      <span className="logo__mark" aria-hidden>
        <Image src="/media/brand-mark.webp" alt="" width={28} height={28} />
      </span>
      <span>stella</span>
    </Link>
  );
}
