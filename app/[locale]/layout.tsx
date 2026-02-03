import type { Metadata } from "next";
import localFont from "next/font/local";
import "../globals.css";
import { cn } from "@/lib/utils";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/i18n-config';
import type { LocaleParams } from '@/lib/types/i18n';

const workSans = localFont({
  src: [
    {
      path: "../fonts/work-sans-v24-latin-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/work-sans-v24-latin-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/work-sans-v24-latin-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../fonts/work-sans-v24-latin-700.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/work-sans-v24-latin-800.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-work-sans",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata(
  { params }: LocaleParams
): Promise<Metadata> {
  const { locale } = await params;
  const messages = await getMessages({ locale });
  const metadata = messages.metadata as any;

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://vaixgroup.com';

  return {
    title: {
      template: `%s | ${metadata.siteName}`,
      default: metadata.title,
    },
    description: metadata.description,
    keywords: metadata.keywords,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        'en': '/en',
        'ja': '/ja',
        'vi': '/vi',
      },
    },
    openGraph: {
      type: "website",
      locale: locale === 'en' ? 'en_US' : locale === 'ja' ? 'ja_JP' : 'vi_VN',
      url: `${baseUrl}/${locale}`,
      siteName: metadata.siteName,
      title: metadata.title,
      description: metadata.description,
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  // Validate locale
  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  // Load messages for this locale
  const messages = await getMessages({ locale });

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          workSans.variable
        )}
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Header />
          <main>{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
