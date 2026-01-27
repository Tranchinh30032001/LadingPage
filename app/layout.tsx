import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const workSans = localFont({
  src: [
    {
      path: "./fonts/work-sans-v24-latin-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/work-sans-v24-latin-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/work-sans-v24-latin-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/work-sans-v24-latin-700.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/work-sans-v24-latin-800.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-work-sans",
  display: "swap",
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
          workSans.variable
        )}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}