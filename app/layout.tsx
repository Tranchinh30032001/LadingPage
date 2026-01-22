import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Dùng Inter cho phổ biến, hoặc Geist
import "./globals.css";
import { cn } from "@/lib/utils";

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
  description: "Mô tả ngắn gọn chuẩn SEO về sản phẩm/dịch vụ của landing page (khoảng 150-160 ký tự).",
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
        {children}
      </body>
    </html>
  );
}