import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n-config';

export interface Service {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  heroImage: string;
  // SEO metadata
  seo: {
    title: string;
    description: string;
    keywords?: string[];
  };
}

// Static data that doesn't need translation
const serviceStaticData = {
  offshore: {
    slug: "offshore",
    href: "/services/offshore",
    heroImage: "/images/services/offshore/offshore-hero.png"
  },
  "web-development": {
    slug: "web-development",
    href: "/services/web-development",
    heroImage: "/images/services/web-development/web-development-hero.png"
  },
  "mobile-app": {
    slug: "mobile-app",
    href: "/services/mobile-app",
    heroImage: "/images/services/mobile-app/mobile-app-hero.png",
    shortTitle: "Mobile App",
    heroSubtitle: "Create Engaging Mobile Experiences for iOS & Android",
    heroDescription:
      "Native and cross-platform mobile applications built with React Native and Flutter. We create intuitive, performant apps that engage users and drive business results.",
    seo: {
      title: "Mobile App Development Services | VAIX",
      description:
        "iOS and Android app development. Native and cross-platform solutions using React Native and Flutter.",
      keywords: ["mobile app", "iOS development", "Android development", "React Native", "Flutter"]
    }
  },
  "erp-mes": {
    slug: "erp-mes",
    href: "/services/erp-mes",
    heroImage: "/images/services/erp-mes/erp-mes-hero.png"
  },
  robotics: {
    slug: "robotics",
    href: "/services/robotics",
    heroImage: "/images/services/robotics/robotics-hero.png"
  },
  "ai-solutions": {
    slug: "ai-solutions",
    href: "/services/ai-solutions",
    heroImage: "/images/services/ai-solutions/ai-solutions-hero.png"
  },
  "vr-ar": {
    slug: "vr-ar",
    href: "/services/vr-ar",
    heroImage: "/images/services/vr-ar/vr-ar-hero.png"
  },
  "cad-cam-design": {
    slug: "cad-cam-design",
    href: "/services/cad-cam-design",
    heroImage: "/images/services/cad-cam/cad-cam-hero.png"
  }
} as const;

export async function getServiceBySlug(slug: string, locale: Locale): Promise<Service | undefined> {
  const staticData = serviceStaticData[slug as keyof typeof serviceStaticData];
  if (!staticData) return undefined;

  const t = await getTranslations({ locale, namespace: 'services' });
  const serviceData = t.raw(slug);

  if (!serviceData) return undefined;

  return {
    ...staticData,
    title: serviceData.title,
    shortTitle: serviceData.shortTitle,
    heroSubtitle: serviceData.heroSubtitle,
    heroDescription: serviceData.heroDescription,
    seo: {
      title: serviceData.seo.title,
      description: serviceData.seo.description
    }
  };
}

export function getAllServiceSlugs(): string[] {
  return Object.keys(serviceStaticData);
}

// Navigation menu data (for Header component) - needs locale
export async function getServiceNavItems(locale: Locale) {
  const t = await getTranslations({ locale, namespace: 'services' });

  return Object.keys(serviceStaticData).map((slug) => ({
    title: t(`${slug}.title`),
    href: `/${locale}/services/${slug}`
  }));
}
