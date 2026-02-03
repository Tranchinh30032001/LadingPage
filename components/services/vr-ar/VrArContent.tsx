"use client";

import { BenefitCard } from "@/components/services/cards";
import { ServiceIconCard } from "@/components/services/cards";
import { FadeIn, ScaleIn } from "@/components/ui/motion-wrapper";
import Image from "next/image";
import { CTABannerService } from "../CTABannerService";

const whyVaixItems = [
  {
    title: "Risk-Free Safety Mastery",
    icon: "/images/services/vr-ar/risk-free-safety-mastery.png",
    description: "Master safety simulations and common error scenarios in a safe, risk-free virtual setting to eliminate workplace accidents and human lives."
  },
  {
    title: "Optimized Process Efficiency",
    icon: "/images/services/vr-ar/optimized-process-efficiency.png",
    description: "Streamline operations with high-precision production, embedded real-time feedback, and scenario loops to impact your physical assembly line."
  },
  {
    title: "Precision AR Maintenance",
    icon: "/images/services/vr-ar/precision-ar-maintenance.png",
    description: "Reduce downtime using real-time AR guidance, service alerts, and remote expert collaboration. Maintain technical standards with step-by-step visualized procedures."
  },
  {
    title: "Enterprise-Grade Stability",
    icon: "/images/services/vr-ar/enterprise-grade-stability.png",
    description: "Deploy highly stable, scalable 3D environment built for long-term industrial reliability and seamless multi-user collaboration."
  }
];

const ourServicesItems = [
  {
    title: "VR Industrial Safety Mastery",
    icon: "/images/services/vr-ar/vr-industrial-safety-mastery.png",
    details: [
      "Focus: Zero-accident culture training",
      "Content: Simulates high-risk scenarios and hazards in a ultra-realistic virtual space for testing and refining protocol flows, without risking actual production."
    ]
  },
  {
    title: "VR Technical Process Training",
    icon: "/images/services/vr-ar/vr-technical-process-training.png",
    details: [
      "Focus: Skill standardization and competency tracking",
      "Benefit: Reduces learning time (50%) by offering step-by-step VR assembly lines with real-time quality control for entire workflows."
    ]
  },
  {
    title: "AR Intelligent Maintenance Support",
    icon: "/images/services/vr-ar/ar-intelligent-maintenance-support.png",
    details: [
      "Focus: Minimizing downtime and maintenance costs",
      "How It Works: AR overlays digital manuals, schematics, and remote expert guidance over real equipment—enabling technicians to perform repair-level work on site."
    ]
  },
  {
    title: "Smart Factory Process Simulation",
    icon: "/images/services/vr-ar/smart-factory-process-simulation.png",
    details: [
      "Focus: Operational efficiency & scenario stress-testing",
      "Application: Advanced production process simulation lets you test complex line before deployment to detect absent ahead-of-time during factory ramp-up or expansions."
    ]
  }
];

// Core Technologies logos - user will fill in later
const coreTechnologies = [
  { name: "AR", logo: "/images/services/vr-ar/tech-ar.png" },
  { name: "VR", logo: "/images/services/vr-ar/tech-vr.png" },
  { name: "XR", logo: "/images/services/vr-ar/tech-xr.png" },
  { name: "Three.js", logo: "/images/services/vr-ar/tech-threejs.png" },
  { name: "Unity", logo: "/images/services/vr-ar/tech-unity.png" },
  { name: "Unreal Engine", logo: "/images/services/vr-ar/tech-unreal.png" }
];

// Tech Engine sections - user will fill images later
const techEngineItems = [
  {
    title: "3D MODELING",
    image: "/images/services/vr-ar/tech-engine-3d-modeling.png",
    items: ["3DS MAX", "ZBRUSH", "SUBSTANCE PAINTER", "PHOTOSHOP", "MARVELOUS DESIGNER"]
  },
  {
    title: "3D INTERACTION & VR TRAINING",
    image: "/images/services/vr-ar/tech-engine-vr-training.png",
    items: ["UNREAL ENGINE", "UNITY", "OCULUS, META QUEST", "VIVE/VIVEPORT", "PICO NEO", "SKYWORTH"]
  },
  {
    title: "3D ANIMATION",
    image: "/images/services/vr-ar/tech-engine-animation.png",
    items: ["CINEMA 4D", "3DS MAX", "MAYA", "PHOTOSHOP", "AFTER EFFECT"]
  },
  {
    title: "UX/UI DESIGN",
    image: "/images/services/vr-ar/tech-engine-ux-ui.png",
    items: ["SKETCHAPP", "ADOBE XD", "FIGMA", "ILLUSTRATOR", "PHOTOSHOP", "AFTER EFFECT"]
  }
];

export function VrArContent() {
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

      {/* Our Services Section */}
      <section className="container py-12 md:py-16">
        <FadeIn>
          <h2 className="text-2xl font-bold text-foreground mb-8 md:text-3xl">
            Our services
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 mt-12">
          {ourServicesItems.map((item, index) => (
            <FadeIn key={item.title} direction="up" delay={index * 0.08}>
              <div className="flex flex-col h-full">
                <ServiceIconCard
                  title={item.title}
                  icon={item.icon}
                  iconAlt={item.title}
                  className="mb-6"
                />
                
                {/* Details list below the card */}
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {item.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Core Technologies Section */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="container">
          <FadeIn>
            <h2 className="text-2xl font-bold text-foreground mb-12 md:text-3xl">
              Core Technologies
            </h2>
          </FadeIn>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 items-center justify-items-center max-w-4xl mx-auto">
            {coreTechnologies.map((tech, index) => (
              <FadeIn key={tech.name} direction="up" delay={index * 0.05}>
                <div className="flex items-center justify-center h-24 w-32">
                  <Image
                    src={tech.logo}
                    alt={tech.name}
                    width={128}
                    height={96}
                    className="object-contain"
                  />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Engine Section */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-blue-900 via-blue-700 to-cyan-500">
        <div className="container">
          <FadeIn>
            <h2 className="text-2xl font-bold text-white mb-12 md:text-3xl">
              Tech Engine
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {techEngineItems.map((item, index) => (
              <FadeIn key={item.title} direction="up" delay={index * 0.1}>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Image */}
                    <div className="flex items-center justify-center">
                      <div className="relative w-full max-w-[200px] aspect-video rounded-lg overflow-hidden bg-white/5">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col justify-center">
                      <h3 className="text-lg font-bold text-white mb-4">
                        {item.title}
                      </h3>
                      <ul className="space-y-1">
                        {item.items.map((tool, idx) => (
                          <li key={idx} className="text-sm text-white/90 flex items-start">
                            <span className="mr-2">•</span>
                            <span>{tool}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CTABannerService />
    </>
  );
}
