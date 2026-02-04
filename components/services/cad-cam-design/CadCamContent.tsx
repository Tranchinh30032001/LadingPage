"use client";

import { BenefitCard } from "@/components/services/cards";
import { ServiceIconCard } from "@/components/services/cards";
import { FadeIn, ScaleIn } from "@/components/ui/motion-wrapper";
import Image from "next/image";
import { CTABannerService } from "../CTABannerService";

interface WhyVaixItem {
  title: string;
  description: string;
}

interface ServiceItem {
  title: string;
  description: string;
}

interface CadCamContentProps {
  whyVaix: {
    title: string;
    items: WhyVaixItem[];
  };
  ourServices: {
    title: string;
    items: ServiceItem[];
  };
  toolsAndSoftwares: {
    title: string;
  };
}

const iconMap: Record<string, string> = {
  "Japanese Standards Compliance": "/images/services/cad-cam/japanese-standards-compliance.png",
  "日本規格準拠": "/images/services/cad-cam/japanese-standards-compliance.png",
  "Tuân thủ Tiêu chuẩn Nhật Bản": "/images/services/cad-cam/japanese-standards-compliance.png",
  "Cost-Efficiency & Scalability": "/images/services/cad-cam/cost-efficiency-scalability.png",
  "コスト効率とスケーラビリティ": "/images/services/cad-cam/cost-efficiency-scalability.png",
  "Hiệu quả Chi phí & Khả năng mở rộng": "/images/services/cad-cam/cost-efficiency-scalability.png",
  "Security & Confidentiality": "/images/services/cad-cam/security-confidentiality.png",
  "セキュリティと機密性": "/images/services/cad-cam/security-confidentiality.png",
  "Bảo mật & Bảo mật Thông tin": "/images/services/cad-cam/security-confidentiality.png",
  "Seamless Communication": "/images/services/cad-cam/seamless-communication.png",
  "シームレスなコミュニケーション": "/images/services/cad-cam/seamless-communication.png",
  "Giao tiếp Liền mạch": "/images/services/cad-cam/seamless-communication.png"
};

const serviceIconMap: Record<string, string> = {
  "CAD Design": "/images/services/cad-cam/cad-design.png",
  "CAD設計": "/images/services/cad-cam/cad-design.png",
  "Thiết kế CAD": "/images/services/cad-cam/cad-design.png",
  "3D Modeling": "/images/services/cad-cam/3d-modeling.png",
  "3Dモデリング": "/images/services/cad-cam/3d-modeling.png",
  "Mô hình 3D": "/images/services/cad-cam/3d-modeling.png",
  "CAD Tracing": "/images/services/cad-cam/cad-tracing.png",
  "CADトレース": "/images/services/cad-cam/cad-tracing.png",
  "Vẽ lại CAD": "/images/services/cad-cam/cad-tracing.png",
  "Disassembly Drawing": "/images/services/cad-cam/disassembly-drawing.png",
  "分解図面": "/images/services/cad-cam/disassembly-drawing.png",
  "Bản vẽ Tháo rời": "/images/services/cad-cam/disassembly-drawing.png"
};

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

export function CadCamContent({ whyVaix, ourServices, toolsAndSoftwares: tools }: CadCamContentProps) {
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
                icon={iconMap[item.title] || "/images/services/cad-cam/japanese-standards-compliance.png"}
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
            {ourServices.title}
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 mt-12">
          {ourServices.items.map((item, index) => (
            <FadeIn key={item.title} direction="up" delay={index * 0.08}>
              <div className="flex flex-col h-full">
                <ServiceIconCard
                  title={item.title}
                  icon={serviceIconMap[item.title] || "/images/services/cad-cam/cad-design.png"}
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
              {tools.title}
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
