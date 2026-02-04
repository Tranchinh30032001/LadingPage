"use client";

import { BenefitCard, ServiceFeatureCard } from "@/components/services/cards";
import { FadeIn, ScaleIn } from "@/components/ui/motion-wrapper";
import Image from "next/image";
import { CTABannerService } from "../CTABannerService";
import TechnologiesSection from "../TechnologiesSection";

interface WhyVaixItem {
  title: string;
  description: string;
}

interface CoreServiceItem {
  title: string;
  description: string;
}

interface MobileAppContentProps {
  whyVaix: {
    title: string;
    items: WhyVaixItem[];
  };
  process: {
    title: string;
  };
  coreServices: {
    title: string;
    items: CoreServiceItem[];
  };
  technologiesSection?: {
    title: string;
    description: string;
  };
}

const iconMap: Record<string, string> = {
  "End-to-End Support": "/images/services/mobile-app/end-to-end-support.png",
  "エンドツーエンドサポート": "/images/services/mobile-app/end-to-end-support.png",
  "Hỗ trợ toàn diện": "/images/services/mobile-app/end-to-end-support.png",
  "QA Excellence": "/images/services/mobile-app/qa-excellence.png",
  "Xuất sắc về QA": "/images/services/mobile-app/qa-excellence.png",
  "Post-Launch Companion": "/images/services/mobile-app/post-launch-companion.png",
  "ローンチ後のパートナー": "/images/services/mobile-app/post-launch-companion.png",
  "Đồng hành sau ra mắt": "/images/services/mobile-app/post-launch-companion.png",
  "Latest Technology Adoption": "/images/services/mobile-app/latest-technology-adoption.png",
  "最新テクノロジーの採用": "/images/services/mobile-app/latest-technology-adoption.png",
  "Áp dụng công nghệ mới nhất": "/images/services/mobile-app/latest-technology-adoption.png"
};

const serviceIconMap: Record<string, string> = {
  "Native App Development": "/images/services/mobile-app/native-app-development.png",
  "ネイティブアプリ開発": "/images/services/mobile-app/native-app-development.png",
  "Phát Triển Ứng Dụng Native": "/images/services/mobile-app/native-app-development.png",
  "Hybrid App Development": "/images/services/mobile-app/hybrid-app-development.png",
  "ハイブリッドアプリ開発": "/images/services/mobile-app/hybrid-app-development.png",
  "Phát Triển Ứng Dụng Hybrid": "/images/services/mobile-app/hybrid-app-development.png",
  "App Maintenance & Support": "/images/services/mobile-app/app-maintenance-support.png",
  "アプリ保守・サポート": "/images/services/mobile-app/app-maintenance-support.png",
  "Bảo Trì & Hỗ Trợ Ứng Dụng": "/images/services/mobile-app/app-maintenance-support.png"
};

const appDevProcessSrc = "/images/services/mobile-app/mobile-app-process.png";

const technologies = [
  {
    category: "Frontend",
    items: [
      { name: "JavaScript", logo: "/images/services/common/technologies/javascript.png" },
      { name: "React", logo: "/images/services/common/technologies/react.png" },
      { name: "Vue", logo: "/images/services/common/technologies/vue.png" },
      { name: "TypeScript", logo: "/images/services/common/technologies/typescript.png" },
    ]
  },
  {
    category: "Backend",
    items: [
      { name: "PHP", logo: "/images/services/common/technologies/php.png" },
      { name: "Ruby", logo: "/images/services/common/technologies/ruby.png" },
      { name: "Java", logo: "/images/services/common/technologies/java.png" },
      { name: "Node.js", logo: "/images/services/common/technologies/nodejs.png" },
      { name: "Redis", logo: "/images/services/common/technologies/redis.png" },
      { name: "JavaScript", logo: "/images/services/common/technologies/javascript.png" },
    ]
  },
  {
    category: "Frameworks",
    items: [
      { name: "Laravel", logo: "/images/services/common/technologies/laravel.png" },
      { name: "Rails", logo: "/images/services/common/technologies/rails.png" },
      { name: "Hibernate", logo: "/images/services/common/technologies/hibernate.png" },
      { name: "Spring", logo: "/images/services/common/technologies/spring.png" },
    ]
  },
  {
    category: "Database",
    items: [
      { name: "PostgreSQL", logo: "/images/services/common/technologies/postgresql.png" },
      { name: "MySQL", logo: "/images/services/common/technologies/mysql.png" },
      { name: "SQL Server", logo: "/images/services/common/technologies/sqlserver.png" },
      { name: "Oracle", logo: "/images/services/common/technologies/oracle.png" },
      { name: "MongoDB", logo: "/images/services/common/technologies/mongodb.png" },
      { name: "Redis", logo: "/images/services/common/technologies/redis.png" },
    ]
  }
];

export function MobileAppContent({ whyVaix, process, coreServices, technologiesSection }: MobileAppContentProps) {
  return (
    <>
      {/* Why VAIX? Section */}
      <section className="container py-12 md:py-16">
        <FadeIn>
          <h2 className="text-2xl font-bold text-foreground mb-8 md:text-3xl">
            {whyVaix.title}
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyVaix.items.map((item, index) => (
            <ScaleIn key={item.title} delay={index * 0.1}>
              <BenefitCard
                title={item.title}
                description={item.description}
                icon={iconMap[item.title] || "/images/services/mobile-app/end-to-end-support.png"}
                iconAlt={item.title}
              />
            </ScaleIn>
          ))}
        </div>
      </section>

      {/* Mobile App Development Process Section */}
      <section className="py-12 md:py-16 bg-[#eff3f8]">
        <FadeIn>
          <h2 className="container text-2xl font-bold text-foreground mb-8 md:text-3xl">
            {process.title}
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="flex flex-col items-center">
            <div className="w-full max-w-4xl rounded-lg p-8 flex items-center justify-center min-h-[500px] bg-gray-50">
              <Image
                src={appDevProcessSrc}
                alt={process.title}
                width={1000}
                height={500}
                className="object-contain"
              />
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Core Services Section */}
      <section className="container py-12 md:py-16">
        <FadeIn>
          <h2 className="text-2xl font-bold text-foreground mb-8 md:text-3xl">
            {coreServices.title}
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {coreServices.items.map((item, index) => (
            <FadeIn key={item.title} direction="up" delay={index * 0.08}>
              <ServiceFeatureCard
                title={item.title}
                description={item.description}
                icon={serviceIconMap[item.title] || "/images/services/mobile-app/native-app-development.png"}
                iconAlt={item.title}
              />
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Technologies Section */}
      <TechnologiesSection
        technologies={technologies}
        minBoxes={6}
        title={technologiesSection?.title}
        description={technologiesSection?.description}
      />

      {/* CTA Banner */}
      <CTABannerService />
    </>
  );
}
