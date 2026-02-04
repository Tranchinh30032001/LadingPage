"use client";
import Link from "next/link";
import Image from "next/image";
import * as React from "react";
import { Globe } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { useTranslations, useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { locales, localeNames } from '@/i18n-config';


const SERVICE_SLUGS = [
  "offshore",
  "web-development",
  "mobile-app",
  "erp-mes",
  "robotics",
  "ai-solutions",
  "vr-ar",
  "cad-cam-design"
];

export function Header() {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  // Create service navigation items from translations
  const serviceNavItems = SERVICE_SLUGS.map(slug => ({
    title: t(`services.${slug}.title`),
    href: `/services/${slug}`
  }));

  // Function to switch locale
  const switchLocale = (newLocale: string) => {
    // Remove current locale from pathname
    const pathWithoutLocale = pathname.replace(`/${locale}`, '');
    // Navigate to new locale
    router.push(`/${newLocale}${pathWithoutLocale}`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60 flex justify-center">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo Section */}
        <div className="flex w-[200px] justify-start shrink-0">
          <Link href={`/${locale}`} className="flex items-center space-x-2">
            <Image
              src="/vaix-logo.svg"
              alt="VAIX Logo"
              width={100}
              height={32}
              className="h-12 w-auto shrink-0"
              priority
            />
          </Link>
        </div>

        {/* Desktop Navigation - Centered */}
        <nav className="hidden md:flex flex-1 justify-center">
          <NavigationMenu key={pathname} viewport={false}>
            <NavigationMenuList className="gap-6">
              <NavigationMenuItem>
                <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                  <Link href={`/${locale}`}>{t('header.nav.home')}</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                  <Link href={`/${locale}/company`}>{t('header.nav.company')}</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger>{t('header.nav.services')}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="flex flex-col w-[280px] p-4 bg-[#565656] ">
                    {serviceNavItems.map((service) => (
                      <ListItem key={service.href} href={`/${locale}${service.href}`}>
                        {service.title}
                      </ListItem>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                  <Link href={`/${locale}/careers`}>{t('header.nav.careers')}</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                  <Link href={`/${locale}/contact`}>{t('header.nav.contact')}</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </nav>

        {/* Language Selector - Right Aligned */}
        <div className="flex w-[200px] justify-end items-center space-x-4">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="flex items-center gap-1 font-medium">
                  <Globe className="h-4 w-4" />
                  <span>{locale.toUpperCase()}</span>
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="flex flex-col w-[150px] p-2 bg-background">
                    {locales.map((loc) => (
                      <li key={loc}>
                        <button
                          onClick={() => switchLocale(loc)}
                          className={cn(
                            "w-full text-left px-3 py-2 text-sm rounded-sm hover:bg-accent transition-colors",
                            locale === loc && "bg-accent"
                          )}
                        >
                          {localeNames[loc]}
                        </button>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </div>
    </header>
  );
}

const ListItem = React.forwardRef<React.ElementRef<"a">, React.ComponentPropsWithoutRef<"a">>(
  ({ className, children, ...props }, ref) => {
    return (
      <li>
        <NavigationMenuLink asChild>
          <a
            ref={ref}
            className={cn(
              "block mb-2 select-none text-base font-semibold leading-none no-underline outline-none transition-colors text-white hover:text-primary focus:text-primary",
              className
            )}
            {...props}
          >
            {children}
          </a>
        </NavigationMenuLink>
      </li>
    );
  }
);
ListItem.displayName = "ListItem";
