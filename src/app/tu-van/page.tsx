import type { Metadata } from "next";
import Link from "next/link";
import { ConsultForm } from "@/components/ConsultForm";
import { LangSwitch } from "@/components/LangSwitch";
import { Logo, Open } from "@/components/ui";
import { getCopy } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy();
  return {
    title: t.form.metaTitle,
    robots: { index: false, follow: false },
  };
}

export default async function ConsultationPage() {
  const { lang, t } = await getCopy();
  const { form, ui } = t;

  return (
    <main className="form-page">
      <div className="form-wrap">
        <div className="form-top">
          <Logo label={ui.logoAria} />
          <LangSwitch lang={lang} label={ui.langLabel} />
        </div>
        <h1 className="h2" style={{ marginTop: 28 }}>
          {form.title}
        </h1>
        <p className="lead" style={{ marginTop: 10 }}>
          {form.intro}
        </p>
        <div className="form-card">
          <ConsultForm form={form} />
        </div>
        <p style={{ marginTop: 24, fontSize: 14 }}>
          <Link href="/">{form.back}</Link>
        </p>
        <p style={{ marginTop: 12 }}>
          <Open>{form.lawyerOpen}</Open>
        </p>
      </div>
    </main>
  );
}
