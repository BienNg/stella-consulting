import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { getCopy } from "@/lib/locale";
import "./globals.css";

// Clean modern sans (Meridian-like). Manrope supports Vietnamese; avoids Inter/Roboto/system defaults.
const manrope = Manrope({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getCopy();
  return {
    title: t.meta.title,
    description: t.meta.description,
    robots: { index: false, follow: false },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2F241C",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { lang } = await getCopy();
  return (
    <html lang={lang}>
      <body className={manrope.variable}>{children}</body>
    </html>
  );
}
