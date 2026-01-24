import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const fontHeading = Inter({
  subsets: ["latin"],
  variable: "--font-heading",
});

const fontBody = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Tên Công Ty",
    default: "Tên Công Ty - Giải pháp tối ưu cho bạn",
  },
  description: "Mô tả ngắn gọn chuẩn SEO về sản phẩm/dịch vụ của landing page.",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://your-domain.com",
    siteName: "Tên Công Ty",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          fontHeading.variable,
          fontBody.variable
        )}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}