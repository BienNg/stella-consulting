import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

// Clean modern sans (Meridian-like). Manrope supports Vietnamese; avoids Inter/Roboto/system defaults.
const manrope = Manrope({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Stella – Tư vấn kinh doanh 1:1 cho coach và giáo viên",
  description:
    "Khách hàng mới đều đặn, có kế hoạch cho coach và giáo viên. Tư vấn kinh doanh 1:1, đồng hành cùng bạn khi triển khai.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2F241C",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body className={manrope.variable}>{children}</body>
    </html>
  );
}
