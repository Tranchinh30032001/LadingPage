"use client";

import { BenefitCard, ServiceFeatureCard } from "@/components/services/cards";
import { FadeIn, ScaleIn, StaggerContainer } from "@/components/ui/motion-wrapper";
import Image from "next/image";
import { CTABannerService } from "../CTABannerService";
import TechnologiesSection from "../TechnologiesSection";

interface WhyVaixItem {
  title: string;
  description: string;
}

interface KintoneProcessItem {
  title: string;
  description: string;
}

interface WebDevelopmentContentProps {
  whyVaix: {
    title: string;
    items: WhyVaixItem[];
  };
  tailorMade: {
    title: string;
    paragraphs: string[];
  };
  kintone: {
    title: string;
    whatIsKintone: {
      subtitle: string;
      text: string;
    };
    whatVaixCanDo: {
      subtitle: string;
      items: string[];
    };
    process: {
      subtitle: string;
      items: KintoneProcessItem[];
    };
    videoTitle: string;
  };
  technologiesSection?: {
    title: string;
    description: string;
  };
}

const iconMap: Record<string, string> = {
  "Cost optimization": "/images/services/web-development/cost-optimization.png",
  "コスト最適化": "/images/services/web-development/cost-optimization.png",
  "Tối ưu hóa chi phí": "/images/services/web-development/cost-optimization.png",
  "One-time Delivery": "/images/services/web-development/one-time-delivery.png",
  "一括納品": "/images/services/web-development/one-time-delivery.png",
  "Giao hàng một lần": "/images/services/web-development/one-time-delivery.png",
  "Diverse development engagement models": "/images/services/web-development/diverse-dev-engagement-models.png",
  "多様な開発エンゲージメントモデル": "/images/services/web-development/diverse-dev-engagement-models.png",
  "Mô hình hợp tác phát triển đa dạng": "/images/services/web-development/diverse-dev-engagement-models.png",
  "Improvement Capability": "/images/services/web-development/improvement-capability.png",
  "改善能力": "/images/services/web-development/improvement-capability.png",
  "Khả năng cải tiến": "/images/services/web-development/improvement-capability.png"
};

const processIconMap: Record<string, string> = {
  "Create": "/images/services/web-development/kintone-create.png",
  "作成": "/images/services/web-development/kintone-create.png",
  "Tạo": "/images/services/web-development/kintone-create.png",
  "Use": "/images/services/web-development/kintone-use.png",
  "使用": "/images/services/web-development/kintone-use.png",
  "Sử dụng": "/images/services/web-development/kintone-use.png",
  "Optimize": "/images/services/web-development/kintone-optimize.png",
  "最適化": "/images/services/web-development/kintone-optimize.png",
  "Tối ưu hóa": "/images/services/web-development/kintone-optimize.png"
};

const technologies = [
  {
    category: "Frontend",
    items: [
      { name: "HTML5", logo: "/images/services/common/technologies/html5.png" },
      { name: "JavaScript", logo: "/images/services/common/technologies/javascript.png" },
      { name: "CSS3", logo: "/images/services/common/technologies/css3.png" },
      { name: "Vue", logo: "/images/services/common/technologies/vue.png" },
      { name: "TypeScript", logo: "/images/services/common/technologies/typescript.png" },
      { name: "React", logo: "/images/services/common/technologies/react.png" },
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

export function WebDevelopmentContent({ whyVaix, tailorMade, kintone, technologiesSection }: WebDevelopmentContentProps) {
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
                icon={iconMap[item.title] || "/images/services/web-development/cost-optimization.png"}
                iconAlt={item.title}
              />
            </ScaleIn>
          ))}
        </div>
      </section>

      {/* Tailor-made Web Solutions Section */}
      <section className="container py-12 md:py-16">
        <FadeIn>
          <h2 className="text-2xl font-bold text-foreground mb-8 md:text-3xl">
            {tailorMade.title}
          </h2>
        </FadeIn>

        <StaggerContainer className="space-y-6 text-foreground mb-12" staggerChildren={0.1}>
          {tailorMade.paragraphs.map((paragraph, index) => (
            <FadeIn key={index} direction="up" delay={index * 0.1}>
              <p className="leading-relaxed">
                {paragraph}
              </p>
            </FadeIn>
          ))}
        </StaggerContainer>

        {/* Web App Development Process Diagram */}
        <FadeIn delay={0.2}>
          <div className="flex flex-col items-center">
            <div className="w-full max-w-4xl rounded-lg p-8 flex items-center justify-center min-h-[500px]">
              <Image
                src="/images/services/web-development/web-app-process.png"
                alt="Web App Development Process"
                width={1000}
                height={1000}
                className="object-cover"
              />
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Kintone Customization Section */}
      <section className="container py-12 md:py-16">
        <FadeIn>
          <h2 className="text-2xl font-bold text-foreground mb-6 md:text-3xl">
            {kintone.title}
          </h2>
        </FadeIn>

        {/* What is Kintone? */}
        <FadeIn direction="up">
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-foreground mb-3">
              {kintone.whatIsKintone.subtitle}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {kintone.whatIsKintone.text}
            </p>
          </div>
        </FadeIn>

        {/* What VAIX can do? */}
        <FadeIn direction="up" delay={0.1}>
          <div className="mb-12">
            <h3 className="text-lg font-semibold text-foreground mb-3">
              {kintone.whatVaixCanDo.subtitle}
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {kintone.whatVaixCanDo.items.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>

        {/* Process of developing a Kintone application */}
        <div className="mb-12">
          <FadeIn>
            <h3 className="text-lg font-semibold text-foreground mb-6">
              {kintone.process.subtitle}
            </h3>
          </FadeIn>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {kintone.process.items.map((item, index) => (
              <FadeIn key={item.title} direction="up" delay={index * 0.08}>
                <ServiceFeatureCard
                  title={item.title}
                  description={item.description}
                  icon={processIconMap[item.title] || "/images/services/web-development/kintone-create.png"}
                  iconAlt={item.title}
                  className="bg-[#F5F5F5] mb-10"
                />
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Kintone Introduction Video */}
        <FadeIn delay={0.2}>
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-6">
              {kintone.videoTitle}
            </h3>

            <div className="w-full min-h-[500px] md:min-h-[600px] aspect-video rounded-lg overflow-hidden">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/2Q5KTZuuqmo?si=0JIcuWzRHMJniElu&autoplay=1"
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Technologies Section */}
      <TechnologiesSection
        technologies={technologies}
        title={technologiesSection?.title}
        description={technologiesSection?.description}
      />
      {/* CTA Banner */}
      <CTABannerService />
    </>
  );
}
