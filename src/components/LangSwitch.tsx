"use client";

import { useRouter } from "next/navigation";
import { LANG_COOKIE, type Lang } from "@/content/site";

const OPTIONS: { id: Lang; label: string }[] = [
  { id: "vi", label: "VI" },
  { id: "en", label: "EN" },
];

export function LangSwitch({ lang, label }: { lang: Lang; label: string }) {
  const router = useRouter();

  function choose(next: Lang) {
    if (next === lang) return;
    document.cookie = `${LANG_COOKIE}=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
    router.refresh();
  }

  return (
    <div className="lang" role="group" aria-label={label}>
      {OPTIONS.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={lang === option.id}
          onClick={() => choose(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
