import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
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
// Import service-specific content components


interface PageProps {
  params: Promise<{ slug: string }>;
}

// Generate static paths for all services (SEO optimization)
export async function generateStaticParams() {
  const slugs = getAllServiceSlugs();
  return slugs.map((slug) => ({ slug }));
}

// Generate metadata for each service page (SEO optimization)
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found | VAIX"
    };
  }

  return {
    title: service.seo.title,
    description: service.seo.description,
    keywords: service.seo.keywords,
    openGraph: {
      title: service.seo.title,
      description: service.seo.description,
      type: "website"
    }
  };
}

// Map slugs to their content components
const serviceContentMap: Record<string, React.ComponentType> = {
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
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const ContentComponent = serviceContentMap[slug];

  return (
    <main>
      {/* Shared Hero Section */}
      <ServiceHero
        title={service.title}
        subtitle={service.heroSubtitle}
        description={service.heroDescription}
        imageSrc={service.heroImage}
        imageAlt={service.title}
      />

      {/* Service-specific content */}
      {ContentComponent && <ContentComponent />}
    </main>
  );
}
