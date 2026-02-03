"use client";

import { BenefitCard, ServiceFeatureCard } from "@/components/services/cards";
import { FadeIn, ScaleIn, StaggerContainer } from "@/components/ui/motion-wrapper";
import Image from "next/image";
import { CTABannerService } from "../CTABannerService";
import TechnologiesSection from "../TechnologiesSection";

const whyVaixItems = [
  {
    title: "Cost optimization",
    icon: "/images/services/web-development/cost-optimization.png",
    description: "Saving 35%-50% compared to onsite team."
  },
  {
    title: "One-time Delivery",
    icon: "/images/services/web-development/one-time-delivery.png",
    description: "We deliver development projects based on clearly defined scope, schedule, and quality requirements."
  },
  {
    title: "Diverse development engagement models",
    icon: "/images/services/web-development/diverse-dev-engagement-models.png",
    description: "We offer diverse development engagement models to flexibly meet different project scopes, timelines, and business needs"
  },
  {
    title: "Improvement Capability",
    icon: "/images/services/web-development/improvement-capability.png",
    description: "We design the web & web apps that are able to improve to enhance performance, usability, and long-term stability."
  }
];

const kintoneProcessItems = [
  {
    title: "Create",
    icon: "/images/services/web-development/kintone-create.png",
    description: "Build an app from scratch or use one of available templates for sales, admin, HR, and more. If you need help to customize your Kintone application, feel free to discuss with us anytime."
  },
  {
    title: "Use",
    icon: "/images/services/web-development/kintone-use.png",
    description: "Once your apps are built, you can track your data through custom views to see the metrics that matter most for your bottom line. If necessary, you can even request us to add custom workflows to effectively manage your tasks."
  },
  {
    title: "Optimize",
    icon: "/images/services/web-development/kintone-optimize.png",
    description: "After using the app, if you need to change a workflow or update the information of your database app, we can support you to redesign and relaunch the app that best suits your company."
  }
];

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

export function WebDevelopmentContent() {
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

      {/* Tailor-made Web Solutions Section */}
      <section className="container py-12 md:py-16">
        <FadeIn>
          <h2 className="text-2xl font-bold text-foreground mb-8 md:text-3xl">
            Tailor-made Web Solutions
          </h2>
        </FadeIn>

        <StaggerContainer className="space-y-6 text-foreground mb-12" staggerChildren={0.1}>
          <FadeIn direction="up">
            <p className="leading-relaxed">
              We provide web and web application development services for Japanese enterprises both in Japan and in Vietnam, focusing on flexible responses to individual business requirements. As a compact and dedicated outsourcing team, we work closely with our clients to develop corporate websites that emphasize clarity, usability, and reliability, as well as practical web applications that support daily operations and internal workflows.
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.1}>
            <p className="leading-relaxed">
              Our development approach prioritizes simple and maintainable designs, ensuring long-term usability and scalability. We carefully follow agreed specifications, schedules, and quality standards throughout each project. Clear communication and shared understanding are maintained to avoid risks and misunderstandings. Security, system stability, and operational continuity are always taken into consideration. Through continuous support and post-release maintenance, we aim to build long-term, trusted partnerships with our Japanese clients.
            </p>
          </FadeIn>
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
            Kintone Customization
          </h2>
        </FadeIn>

        {/* What is Kintone? */}
        <FadeIn direction="up">
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-foreground mb-3">
              What is Kintone?
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Kintone is a web database type business application construction cloud service provided by Cybozu, Inc. Applications such as project management, progress management, and daily report management can be created without programming. Business owners can modify it as necessary, and it is possible to operate the application more in line with the business. It also can house SNS that activates connections between employees; so you can quickly share information within your team or your corporation.
            </p>
          </div>
        </FadeIn>

        {/* What VAIX can do? */}
        <FadeIn direction="up" delay={0.1}>
          <div className="mb-12">
            <h3 className="text-lg font-semibold text-foreground mb-3">
              What VAIX can do?
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>API Integration: Connecting Kintone with your existing ERP or external web services.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Plugin Development: Creating custom features that the standard Kintone platform lacks.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>JavaScript/CSS Customization: Overhauling the UI/UX to match your professional branding.</span>
              </li>
            </ul>
          </div>
        </FadeIn>

        {/* Process of developing a Kintone application */}
        <div className="mb-12">
          <FadeIn>
            <h3 className="text-lg font-semibold text-foreground mb-6">
              Process of developing a Kintone application
            </h3>
          </FadeIn>
          
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {kintoneProcessItems.map((item, index) => (
              <FadeIn key={item.title} direction="up" delay={index * 0.08}>
                <ServiceFeatureCard
                  title={item.title}
                  description={item.description}
                  icon={item.icon}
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
              Kintone Introduction Video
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
      <TechnologiesSection technologies={technologies} />
      {/* CTA Banner */}
      <CTABannerService />
    </>
  );
}
