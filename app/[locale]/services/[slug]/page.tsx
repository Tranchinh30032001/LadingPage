import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMessages } from 'next-intl/server';
import { getAllServiceSlugs, getServiceBySlug } from "@/lib/services/services";
import { OffshoreContent } from "@/components/services/offshore/OffshoreContent";
import { WebDevelopmentContent } from "@/components/services/web-development/WebDevelopmentContent";
import { MobileAppContent } from "@/components/services/mobile-app/MobileAppContent";
import { ErpMesContent } from "@/components/services/erp-mes/ErpMesContent";
import { RoboticsContent } from "@/components/services/robotics/RoboticsContent";
import { AiSolutionsContent } from "@/components/services/ai-solutions/AiSolutionsContent";
import { VrArContent } from "@/components/services/vr-ar/VrArContent";
import { CadCamContent } from "@/components/services/cad-cam-design/CadCamContent";
import { ServiceHero } from "@/components/services/ServiceHero";
import type { Locale } from "@/i18n-config";

interface PageProps {
  params: Promise<{ slug: string; locale: Locale }>;
}

// Generate static paths for all services (SEO optimization)
export async function generateStaticParams() {
  const slugs = getAllServiceSlugs();
  return slugs.map((slug) => ({ slug }));
}

// Generate metadata for each service page (SEO optimization)
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, locale } = await params;
  const service = await getServiceBySlug(slug, locale);

  if (!service) {
    return {
      title: "Service Not Found | VAIX"
    };
  }

  return {
    title: service.seo.title,
    description: service.seo.description,
    openGraph: {
      title: service.seo.title,
      description: service.seo.description,
      type: "website"
    }
  };
}

// Map slugs to their content components
const serviceContentMap: Record<string, React.ComponentType<any>> = {
  "offshore": OffshoreContent,
  "web-development": WebDevelopmentContent,
  "mobile-app": MobileAppContent,
  "erp-mes": ErpMesContent,
  "robotics": RoboticsContent,
  "ai-solutions": AiSolutionsContent,
  "vr-ar": VrArContent,
  "cad-cam-design": CadCamContent
};

export default async function ServicePage({ params }: PageProps) {
  const { slug, locale } = await params;
  const service = await getServiceBySlug(slug, locale);
  const messages = await getMessages({ locale }) as any;

  if (!service) {
    notFound();
  }

  const ContentComponent = serviceContentMap[slug];
  // Get service-specific translations
  const serviceTranslations = messages.services?.[slug]?.detail || {};
  // Get common translations (e.g., technologies section)
  const commonTranslations = {
    technologiesSection: messages.services?.common?.technologies
  };

  return (
    <main>
      {/* Shared Hero Section */}
      <ServiceHero
        title={service.title}
        subtitle={service.heroSubtitle}
        description={service.heroDescription}
        imageSrc={service.heroImage}
        imageAlt={service.title}
        cta={messages.services.cta}
      />

      {/* Service-specific content */}
      {ContentComponent && <ContentComponent {...serviceTranslations} {...commonTranslations} />}
    </main>
  );
}
