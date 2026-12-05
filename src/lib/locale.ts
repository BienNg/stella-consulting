import { cookies } from "next/headers";
import { copy, LANG_COOKIE, type Lang, type SiteCopy } from "@/content/site";

export async function getLang(): Promise<Lang> {
  const jar = await cookies();
  return jar.get(LANG_COOKIE)?.value === "en" ? "en" : "vi";
}

export async function getCopy(): Promise<{ lang: Lang; t: SiteCopy }> {
  const lang = await getLang();
  return { lang, t: copy[lang] };
}
