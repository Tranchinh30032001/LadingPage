"use client";

import { BenefitCard } from "@/components/services/cards";
import { ServiceIconCard } from "@/components/services/cards";
import { FadeIn, ScaleIn } from "@/components/ui/motion-wrapper";
import Image from "next/image";
import { CTABannerService } from "../CTABannerService";

const whyVaixItems = [
  {
    title: "Japanese Standards Compliance",
    icon: "/images/services/cad-cam/japanese-standards-compliance.png",
    description: "We are well-versed in JIS (Japanese Industrial Standards) and possess the cultural fluency to work in harmony with global design and engineering teams."
  },
  {
    title: "Cost-Efficiency & Scalability",
    icon: "/images/services/cad-cam/cost-efficiency-scalability.png",
    description: "Reduce your overhead costs significantly without compromising on the speed or quality of your deliverables."
  },
  {
    title: "Security & Confidentiality",
    icon: "/images/services/cad-cam/security-confidentiality.png",
    description: "We implement enterprise-grade data protection protocols to ensure your intellectual property and design blueprints remain secure."
  },
  {
    title: "Seamless Communication",
    icon: "/images/services/cad-cam/seamless-communication.png",
    description: "Our project managers are proficient in Japanese, ensuring that technical requirements are understood perfectly and feedback is implemented instantly."
  }
];

const ourServicesItems = [
  {
    title: "CAD Design",
    icon: "/images/services/cad-cam/cad-design.png",
    description: "Provide comprehensive 2D and 3D CAD design services tailored for precision manufacturing and tool/die development. Whether you need conceptual sketches or detailed engineering blueprints, we deliver top-notch results ready for production."
  },
  {
    title: "3D Modeling",
    icon: "/images/services/cad-cam/3d-modeling.png",
    description: "We provide 3D modeling services for industrial manufacturing, custom mechanical parts, and product visualization. Turn concepts into precise and detailed 3D models."
  },
  {
    title: "CAD Tracing",
    icon: "/images/services/cad-cam/cad-tracing.png",
    description: "We trace old drawings from paper copies, PDF files, or (blurry) raster images into 2D CAD data. This service is very suitable for clients in the machinery or automotive industry to perform retrofit, obsolete spare parts, or fabricate molds."
  },
  {
    title: "Disassembly Drawing",
    icon: "/images/services/cad-cam/disassembly-drawing.png",
    description: "We specialize in extracting part drawings from assembly models to create detailed part drawings for manufacturing."
  }
];

// Tools & Softwares logos
const toolsAndSoftwares = [
  { name: "AutoCAD", logo: "/images/services/cad-cam/tools/autocad.png" },
  { name: "SolidWorks", logo: "/images/services/cad-cam/tools/solidworks.png" },
  { name: "iCADX", logo: "/images/services/cad-cam/tools/icadx.png" },
  { name: "CATIA", logo: "/images/services/cad-cam/tools/catia.png" },
  { name: "Inventor", logo: "/images/services/cad-cam/tools/inventor.png" },
  { name: "Revit", logo: "/images/services/cad-cam/tools/revit.png" },
  { name: "Adobe PDF", logo: "/images/services/cad-cam/tools/adobe-pdf.png" },
  { name: "Siemens NX", logo: "/images/services/cad-cam/tools/siemens-nx.png" },
  { name: "Maya", logo: "/images/services/cad-cam/tools/maya.png" },
  { name: "SketchUp", logo: "/images/services/cad-cam/tools/sketchup.png" },
  { name: "Mastercam", logo: "/images/services/cad-cam/tools/mastercam.png" }
];

export function CadCamContent() {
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
                
                {/* Description below the card */}
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Tools & Softwares Section */}
      <section className="py-12 md:py-16 bg-gray-100">
        <div className="container">
          <FadeIn>
            <h2 className="text-2xl font-bold text-foreground mb-12 md:text-3xl">
              Tools & Softwares
            </h2>
          </FadeIn>

          <div className="grid grid-cols-4 gap-x-8 gap-y-12 items-center max-w-4xl mx-auto">
            {toolsAndSoftwares.map((tool, index) => (
              <FadeIn key={tool.name} direction="up" delay={index * 0.05}>
                <div className="flex items-center justify-center h-16 w-full">
                  <Image
                    src={tool.logo}
                    alt={tool.name}
                    width={120}
                    height={64}
                    className="object-contain max-h-16 w-auto"
                  />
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
