import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

// Self-hosted by next/font at build time: no request to Google from the visitor's browser.
const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Stella – Tư vấn kinh doanh 1:1 cho coach và giáo viên",
  description:
    "Khách hàng mới đều đặn, có kế hoạch cho coach và giáo viên. Tư vấn kinh doanh 1:1, đồng hành cùng bạn khi triển khai.",
  // Local preview only: keep search engines out until launch.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0E1E30",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body className={beVietnam.variable}>{children}</body>
    </html>
  );
}
