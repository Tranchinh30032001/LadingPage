"use client";
import Link from "next/link";
import { Facebook, Linkedin, Twitter } from "lucide-react";
import { useTranslations, useLocale } from 'next-intl';

export function Footer() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <footer className="w-full bg-black text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="flex flex-col space-y-4">
            <Link href={`/${locale}`} className="inline-block">
              <div className="relative w-fit">
                <span className="text-5xl font-bold tracking-tighter text-white">
                  VA<span className="text-primary">IX</span>
                </span>
                {/* Decorative dots to match logo style */}
                <div className="absolute -top-1 right-0 flex gap-0.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/80"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                </div>
              </div>
            </Link>
          </div>

          {/* Contact Column */}
          <div className="flex flex-col space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-light text-white">{t('footer.contact.title')}</h3>
              <div className="h-0.5 w-full bg-primary"></div>
            </div>

            <div className="space-y-4 text-sm md:text-base font-light">
              <div>
                <p className="text-primary mb-1">{t('footer.contact.email')}</p>
                <a
                  href="mailto:contact@vaixgroup.com"
                  className="hover:text-primary transition-colors"
                >
                  contact@vaixgroup.com
                </a>
              </div>

              <div>
                <p className="text-primary mb-1">{t('footer.contact.vietnam')}</p>
                <a
                  href="tel:+84333846868"
                  className="hover:text-primary transition-colors"
                >
                  (+84)333-84-6868
                </a>
              </div>

              <div>
                <p className="text-primary mb-1">{t('footer.contact.japan')}</p>
                <a
                  href="tel:+819099558079"
                  className="hover:text-primary transition-colors"
                >
                  (+81)909-955-8079
                </a>
              </div>
            </div>
          </div>

          {/* Services Column */}
          <div className="flex flex-col space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-light text-white">{t('footer.services.title')}</h3>
              <div className="h-0.5 w-full bg-primary"></div>
            </div>

            <ul className="space-y-3 text-sm md:text-base font-light">
              {t.raw('footer.services.items').map((service: string, index: number) => (
                <li key={index}>
                  <Link
                    href="#"
                    className="hover:text-primary transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Offices Column */}
          <div className="flex flex-col space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-light text-white">{t('footer.offices.title')}</h3>
              <div className="h-0.5 w-full bg-primary"></div>
            </div>

            <div className="space-y-6 text-sm md:text-base font-light">
              <div>
                <p className="text-primary uppercase mb-2">{t('footer.offices.vaixVietnam')}</p>
                <p>{t('footer.offices.phone')}: (+84)333-84-6868</p>
                <p className="mt-1">
                  {t('footer.offices.address')}: {t('footer.offices.vietnamAddress')}
                </p>
              </div>

              <div>
                <p className="text-primary uppercase mb-2">{t('footer.offices.vaixJapan')}</p>
                <p>{t('footer.offices.phone')}: (+81)909-955-8079</p>
                <p className="mt-1">
                  {t('footer.offices.address')}: {t('footer.offices.japanAddress')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-sm font-light text-gray-400">
          <p className="order-2 md:order-1 mt-4 md:mt-0">
            {t('footer.copyright')}
          </p>

          <div className="flex items-center gap-4 order-1 md:order-2">
            <span className="text-primary">{t('footer.connectUs')}</span>
            <div className="flex gap-4">
              <Link
                href="#"
                className="bg-[#3b5998] p-1.5 rounded-sm hover:opacity-80 transition-opacity"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4 text-white" fill="white" />
              </Link>
              <Link
                href="#"
                className="bg-[#0077b5] p-1.5 rounded-sm hover:opacity-80 transition-opacity"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4 text-white" fill="white" />
              </Link>
              <Link
                href="#"
                className="bg-[#1DA1F2] p-1.5 rounded-sm hover:opacity-80 transition-opacity"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4 text-white" fill="white" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
