import Link from "next/link";
import type { ReactNode } from "react";
import { CTA, FORM_PATH } from "@/content/site";
import { StarMark } from "./Icons";

/** Visible placeholder for an unresolved worksheet item. */
export function Open({ children, block = false }: { children: ReactNode; block?: boolean }) {
  return <span className={block ? "open open--block" : "open"}>{children}</span>;
}

/** The one call-to-action used down the whole page. */
export function Cta({ small = false, label = CTA }: { small?: boolean; label?: string }) {
  return (
    <Link href={FORM_PATH} className={small ? "cta cta--small" : "cta"}>
      <span>{label}</span>
      <span className="cta__icon">
        <StarMark size={small ? 16 : 20} />
      </span>
    </Link>
  );
}

export function CtaRow({ center = false }: { center?: boolean }) {
  return (
    <div className={center ? "cta-row center" : "cta-row"} data-reveal>
      <Cta />
    </div>
  );
}

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="logo" aria-label="Stella – trang chủ">
      <StarMark size={26} />
      <span>stella</span>
    </Link>
  );
}

/** Renders the heading text unchanged, wrapping the first occurrence of `word` in a highlight pill. */
export function Marked({ text, word }: { text: string; word?: string }) {
  const i = word ? text.indexOf(word) : -1;
  if (!word || i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className="mark">{word}</span>
      {text.slice(i + word.length)}
    </>
  );
}
