import type { Metadata } from "next";
import Link from "next/link";
import { form } from "@/content/site";
import { ConsultForm } from "@/components/ConsultForm";
import { Logo, Open } from "@/components/ui";

export const metadata: Metadata = {
  title: "Đặt lịch tư vấn miễn phí – Stella",
  robots: { index: false, follow: false },
};

export default function ConsultationPage() {
  return (
    <main className="form-page">
      <div className="form-wrap">
        <Logo />
        <h1 className="h2" style={{ marginTop: 28 }}>
          {form.title}
        </h1>
        <p className="lead" style={{ marginTop: 10 }}>
          {form.intro}
        </p>
        <div className="form-card">
          <ConsultForm />
        </div>
        <p style={{ marginTop: 24, fontSize: 14 }}>
          <Link href="/">← Quay lại trang chủ</Link>
        </p>
        <p style={{ marginTop: 12 }}>
          <Open>lawyer to review the consent boxes; form tool and data storage still open</Open>
        </p>
      </div>
    </main>
  );
}
