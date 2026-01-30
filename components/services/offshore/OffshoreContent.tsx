"use client";

import { FadeIn, ScaleIn, StaggerContainer } from "@/components/ui/motion-wrapper";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { BenefitCard, ServiceIconCard } from "../cards";
import { CTABannerService } from "../CTABannerService";


const whyVaixItems = [
  {
    title: "Cost saving",
    icon: "/images/services/offshore/cost-saving.png",
    description: "Saving 35%-50% compared to onsite team."
  },
  {
    title: "Smooth Communication",
    icon: "/images/services/offshore/smooth-communication.png",
    description:
      "Our BrSEs act as your cultural and technical translators, ensuring requirements are captured perfectly in Japanese."
  },
  {
    title: "Elite Talents",
    icon: "/images/services/offshore/elite-talents.png",
    description:
      "We recruit top-tier graduates, mostly from HUST, ensuring high logical thinking and technical agility."
  },
  {
    title: "Flexibility Scaling",
    icon: "/images/services/offshore/flexibility-scaling.png",
    description:
      "You can quickly scale up or down as needed without concerns about fixed overhead costs."
  }
];

const offshoreServices = [
  {
    title: "Offshore Mobile App Development",
    icon: "/images/services/offshore/offshore-mobile-app.png"
  },
  {
    title: "Offshore Web & Web App Development",
    icon: "/images/services/offshore/offshore-web-dev.png"
  },
  {
    title: "Offshore ERP/MES Development",
    icon: "/images/services/offshore/offshore-erp-mes.png"
  },
  {
    title: "Offshore Testing",
    icon: "/images/services/offshore/offshore-test.png"
  },
  {
    title: "Offshore Robotics Development",
    icon: "/images/services/offshore/offshore-robo-dev.png"
  },
  {
    title: "Offshore CAD/CAM Design",
    icon: "/images/services/offshore/offshore-cad-cam.png"
  },
  {
    title: "Offshore VR/AR Development",
    icon: "/images/services/offshore/offshore-vr-ar.png"
  },
  {
    title: "Offshore AI Development",
    icon: "/images/services/offshore/offshore-ai-dev.png"
  },
  {
    title: "Offshore Product Development",
    icon: "/images/services/offshore/offshore-product-dev.png"
  }
];

export function OffshoreContent() {
  return (
    <div className="bg-background">
      {/* What is ODC? Section */}
      <section className="container py-12 md:py-16">
        <FadeIn>
          <h2 className="text-2xl font-bold text-foreground mb-8 md:text-3xl">What is ODC?</h2>
        </FadeIn>

        <StaggerContainer className="space-y-6" staggerChildren={0.15}>
          {/* Definition */}
          <FadeIn direction="up">
            <div>
              <h3 className="font-bold text-foreground mb-2">Definition</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                ODC stands for Offshore Development Center. It is a long-term outsourcing model
                where a dedicated software development team is set up offshore to work exclusively
                for a client. The team operates as an extension of the client&apos;s in-house
                organization, following the same processes, standards, and working culture.
              </p>
            </div>
          </FadeIn>

          {/* Who Should Use ODC? */}
          <FadeIn direction="up" delay={0.1}>
            <div>
              <h3 className="font-bold text-foreground mb-2">Who Should Use ODC?</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                ODC is suitable for companies that require continuous software development,
                long-term resource stability, and scalable engineering capacity. It is ideal for
                enterprises, startups, and organizations looking to reduce operational costs while
                maintaining quality and control. Companies expanding digital products or modernizing
                legacy systems can greatly benefit from the ODC model.
              </p>
            </div>
          </FadeIn>

          {/* Pros and Cons */}
          <FadeIn direction="up" delay={0.2}>
            <div>
              <h3 className="font-bold text-foreground mb-2">Pros and Cons</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                <span className="font-semibold text-foreground">Pros:</span> ODC provides cost
                efficiency, stable and dedicated teams, flexible scaling, and strong process
                control. It enables long-term collaboration and knowledge retention, leading to
                higher productivity and consistent quality.
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed mt-2">
                <span className="font-semibold text-foreground">Cons:</span> Initial setup may
                require time for alignment and onboarding, and effective communication management is
                essential to overcome time zone and cultural differences.
              </p>
            </div>
          </FadeIn>
        </StaggerContainer>
      </section>

      {/* Why VAIX? Section */}
      <section className="container py-12 md:py-16">
        <FadeIn>
          <h2 className="text-2xl font-bold text-foreground mb-8 md:text-3xl">Why VAIX?</h2>
        </FadeIn>
        

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyVaixItems.map((item, index) => (
            <ScaleIn key={item.title} delay={index * 0.1}>
              <BenefitCard
                title={item.title}
                description={item.description}
                icon={item.icon}
                iconAlt={item.title}
                className=""
                titleClassName="text-sm"
                descriptionClassName="text-xs"
              />
            </ScaleIn>
          ))}
        </div>
      </section>

      {/* Our Offshore Services Section */}
      <section className="container py-12 md:py-16">
        <FadeIn>
          <h2 className="text-2xl font-bold text-foreground mb-8 md:text-3xl">
            Our Offshore Services
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {offshoreServices.map((service, index) => (
            <FadeIn key={service.title} delay={index * 0.08} direction="up">
              <ServiceIconCard title={service.title} icon={service.icon} />
            </FadeIn>
          ))}
        </div>
      </section>

      <CTABannerService />
    </div>
  );
}
