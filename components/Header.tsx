"use client";
import Link from "next/link";
import Image from "next/image";
import * as React from "react";
import { Globe, ChevronDown } from "lucide-react";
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
  const [servicesOpen, setServicesOpen] = React.useState(false);
  const servicesMenuRef = React.useRef<HTMLDivElement>(null);
  const [localeOpen, setLocaleOpen] = React.useState(false);
  const localeMenuRef = React.useRef<HTMLDivElement>(null);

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

  // Close services menu when pathname changes
  React.useEffect(() => {
    setServicesOpen(false);
    setLocaleOpen(false);
  }, [pathname]);

  // Handle click outside to close menus
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (servicesMenuRef.current && !servicesMenuRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
      if (localeMenuRef.current && !localeMenuRef.current.contains(event.target as Node)) {
        setLocaleOpen(false);
      }
    };

    if (servicesOpen || localeOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [servicesOpen, localeOpen]);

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
                <NavigationMenuLink asChild className={cn(navigationMenuTriggerStyle(), "hover:text-primary")}>
                  <Link href={`/${locale}`}>{t('header.nav.home')}</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild className={cn(navigationMenuTriggerStyle(), "hover:text-primary")}>
                  <Link href={`/${locale}/company`}>{t('header.nav.company')}</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <div ref={servicesMenuRef} className="relative">
                <button
                  type="button"
                  className={cn(
                    navigationMenuTriggerStyle(),
                    "hover:text-primary inline-flex items-center gap-1",
                    servicesOpen && "text-primary"
                  )}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setServicesOpen(!servicesOpen);
                  }}
                  onPointerEnter={(e) => e.stopPropagation()}
                  onPointerMove={(e) => e.stopPropagation()}
                  onPointerLeave={(e) => e.stopPropagation()}
                >
                  {t('header.nav.services')}
                  <ChevronDown 
                    className={cn(
                      "size-3 transition-transform duration-300",
                      servicesOpen && "rotate-180"
                    )}
                  />
                </button>
                {servicesOpen && (
                  <div className="absolute top-full left-0 mt-1.5 w-[280px] p-4 bg-[#565656] rounded-md shadow-lg animate-in fade-in-0 zoom-in-95">
                    <ul className="flex flex-col gap-2">
                      {serviceNavItems.map((service, index) => (
                        <li key={service.href}>
                          <Link
                            href={`/${locale}${service.href}`}
                            className="block select-none text-base font-semibold leading-none no-underline outline-none shadow-2xl transition-colors text-white hover:text-primary focus:text-primary mb-3"
                          >
                            {service.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              <NavigationMenuItem>
                <NavigationMenuLink asChild className={cn(navigationMenuTriggerStyle(), "hover:text-primary")}>
                  <Link href={`/${locale}/careers`}>{t('header.nav.careers')}</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild className={cn(navigationMenuTriggerStyle(), "hover:text-primary")}>
                  <Link href={`/${locale}/contact`}>{t('header.nav.contact')}</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </nav>

        {/* Language Selector - Right Aligned */}
        <div className="flex w-[200px] justify-end items-center space-x-4">
          <div ref={localeMenuRef} className="relative">
            <button
              type="button"
              className={cn(
                navigationMenuTriggerStyle(),
                "flex items-center gap-1 font-medium hover:text-primary",
                localeOpen && "text-primary"
              )}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setLocaleOpen(!localeOpen);
              }}
            >
              <Globe className="h-4 w-4" />
              <span>{locale.toUpperCase()}</span>
              <ChevronDown 
                className={cn(
                  "size-3 transition-transform duration-300",
                  localeOpen && "rotate-180"
                )}
              />
            </button>
            {localeOpen && (
              <div className="absolute top-full right-0 mt-1.5 w-[180px] p-4 bg-[#565656] rounded-md shadow-lg animate-in fade-in-0 zoom-in-95">
                <ul className="flex flex-col gap-2">
                  {locales.map((loc) => (
                    <li key={loc}>
                      <button
                        onClick={() => {
                          switchLocale(loc);
                          setLocaleOpen(false);
                        }}
                        className={cn(
                          "w-full text-left text-base font-semibold leading-none no-underline outline-none transition-colors text-white hover:text-primary focus:text-primary mb-3",
                          locale === loc && "text-primary"
                        )}
                      >
                        {localeNames[loc]}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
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
