"use client";

import { BenefitCard, ServiceFeatureCard } from "@/components/services/cards";
import { FadeIn, ScaleIn } from "@/components/ui/motion-wrapper";
import Image from "next/image";
import { CTABannerService } from "../CTABannerService";
import TechnologiesSection from "../TechnologiesSection";

const whyVaixItems = [
  {
    title: "End-to-End Support",
    icon: "/images/services/mobile-app/end-to-end-support.png",
    description: "From concept consulting to App Store/Google Play submission."
  },
  {
    title: "QA Excellence",
    icon: "/images/services/mobile-app/qa-excellence.png",
    description: "We have a total array of standard devices to ensure compatibility across all screen sizes and OS version."
  },
  {
    title: "Post-Launch Companion",
    icon: "/images/services/mobile-app/post-launch-companion.png",
    description: "We provide continuous updates to keep up with new OS releases."
  },
  {
    title: "Latest Technology Adoption",
    icon: "/images/services/mobile-app/latest-technology-adoption.png",
    description: "We always keep up-to-date with the latest technologies to improve development efficiency, system stability and long-term maintainability."
  }
];

const appDevProcessSrc = "/images/services/mobile-app/mobile-app-process.png"

const coreServicesItems = [
  {
    title: "Native App Development",
    icon: "/images/services/mobile-app/native-app-development.png",
    description: "iOS and Android-based Mobile App Development & Maintenance. VAIX provides full-scale native mobile app development services. Our Mobile App experts combine sophisticated tools and components, flexible user-friendly approaches to design apps that can easily be navigated with comfort and ease by any customers."
  },
  {
    title: "Hybrid App Development",
    icon: "/images/services/mobile-app/hybrid-app-development.png",
    description: "The demand for cross-platform functional applications continues to grow, and Hybrid helps save time from developing this alike for any new platforms coupled to maximise the promotion of Multiple Applications, which leave room to target larger audience and boost performance for mobile environments."
  },
  {
    title: "App Maintenance & Support",
    icon: "/images/services/mobile-app/app-maintenance-support.png",
    description: "We will help to upgrade old apps to modern versions and maintain the next wave of applications on on-going after launch by monitoring performance, fixing bugs, covering tech new, migrating to new languages or better cloud and supporting small later needs and business-focused."
  }
];

const technologies = [
  {
    category: "Frontend",
    items: [
      { name: "Flutter", logo: "/images/services/common/technologies/flutter.png" },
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

export function MobileAppContent() {
  return (
    <>
      {/* Why VAIX? Section */}
      <section className="container py-12 md:py-16">
        <FadeIn>
          <h2 className="text-2xl font-bold text-foreground mb-8 md:text-3xl">
            Why VAIX?
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyVaixItems.map((item, index) => (
            <ScaleIn key={item.title} delay={index * 0.1}>
              <BenefitCard
                title={item.title}
                description={item.description}
                icon={item.icon}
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
            Mobile App Development Process
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="flex flex-col items-center">
            <div className="w-full max-w-4xl rounded-lg p-8 flex items-center justify-center min-h-[500px] bg-gray-50">
              <Image
                src={appDevProcessSrc}
                alt="Mobile App Development Process"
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
            Core Services
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {coreServicesItems.map((item, index) => (
            <FadeIn key={item.title} direction="up" delay={index * 0.08}>
              <ServiceFeatureCard
                title={item.title}
                description={item.description}
                icon={item.icon}
                iconAlt={item.title}
              />
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Technologies Section */}
      <TechnologiesSection technologies={technologies} minBoxes={6} />

      {/* CTA Banner */}
      <CTABannerService />
    </>
  );
}
