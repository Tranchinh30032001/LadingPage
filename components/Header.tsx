import Link from "next/link";
import Image from "next/image";
import * as React from "react";
import { ChevronDown, Globe } from "lucide-react";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "OffShore",
    href: "/services/offshore",
    description: "Expand your team with our dedicated offshore development services.",
  },
  {
    title: "Web & Web App",
    href: "/services/web-development",
    description: "Custom websites and powerful web applications building.",
  },
  {
    title: "Mobile App",
    href: "/services/mobile-app",
    description: "Native and cross-platform mobile application development.",
  },
  {
    title: "ERP MES",
    href: "/services/erp-mes",
    description: "Enterprise resource planning and manufacturing execution systems.",
  },
  {
    title: "Robotics",
    href: "/services/robotics",
    description: "Advanced robotics solutions and automation engineering.",
  },
  {
    title: "CAD/CAM",
    href: "/services/cad-cam",
    description: "Computer-aided design and manufacturing solutions.",
  },
  {
    title: "VR/XR Solutions",
    href: "/services/vr-xr",
    description: "Immersive virtual and extended reality experiences.",
  },
  {
    title: "AI Services",
    href: "/services/ai",
    description: "Artificial intelligence and machine learning integration.",
  },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60 flex justify-center">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo Section */}
        <div className="flex w-[200px] justify-start">
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/vaix-logo.svg"
              alt="VAIX Logo"
              width={100}
              height={32}
              className="h-12 w-auto"
              priority
            />
          </Link>
        </div>

        {/* Desktop Navigation - Centered */}
        <nav className="hidden md:flex flex-1 justify-center">
          <NavigationMenu>
            <NavigationMenuList className="gap-6">
              <NavigationMenuItem>
                <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                  <Link href="/">
                    Home
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                  <Link href="/company">
                    Company
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Services</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    {services.map((service) => (
                      <ListItem
                        key={service.title}
                        title={service.title}
                        href={service.href}
                      >
                        {service.description}
                      </ListItem>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                  <Link href="/careers">
                    Careers
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                  <Link href="/contact">
                    Contact
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </nav>

        {/* Language Selector - Right Aligned */}
        <div className="flex w-[200px] justify-end items-center space-x-4">
          <Button variant="ghost" size="sm" className="hidden md:flex items-center gap-1 font-medium">
            <Globe className="h-4 w-4" />
            <span>EN</span>
            <ChevronDown className="h-3 w-3 opacity-50" />
          </Button>
          {/* Mobile Menu Toggle would go here */}
        </div>
      </div>
    </header>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";
