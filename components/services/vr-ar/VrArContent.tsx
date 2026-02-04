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
  focus?: string;
  content?: string;
  benefit?: string;
  howItWorks?: string;
  application?: string;
}

interface TechEngineItem {
  title: string;
  tools: string[];
}

interface VrArContentProps {
  whyVaix: {
    title: string;
    items: WhyVaixItem[];
  };
  ourServices: {
    title: string;
    items: ServiceItem[];
  };
  coreTechnologies: {
    title: string;
  };
  techEngine: {
    title: string;
    items: TechEngineItem[];
  };
}

const iconMap: Record<string, string> = {
  "Risk-Free Safety Mastery": "/images/services/vr-ar/risk-free-safety-mastery.png",
  "リスクフリー安全習得": "/images/services/vr-ar/risk-free-safety-mastery.png",
  "Thành thạo An toàn Không rủi ro": "/images/services/vr-ar/risk-free-safety-mastery.png",
  "Optimized Process Efficiency": "/images/services/vr-ar/optimized-process-efficiency.png",
  "最適化されたプロセス効率": "/images/services/vr-ar/optimized-process-efficiency.png",
  "Hiệu quả Quy trình Tối ưu hóa": "/images/services/vr-ar/optimized-process-efficiency.png",
  "Precision AR Maintenance": "/images/services/vr-ar/precision-ar-maintenance.png",
  "精密ARメンテナンス": "/images/services/vr-ar/precision-ar-maintenance.png",
  "Bảo trì AR Chính xác": "/images/services/vr-ar/precision-ar-maintenance.png",
  "Enterprise-Grade Stability": "/images/services/vr-ar/enterprise-grade-stability.png",
  "エンタープライズグレードの安定性": "/images/services/vr-ar/enterprise-grade-stability.png",
  "Độ ổn định Cấp doanh nghiệp": "/images/services/vr-ar/enterprise-grade-stability.png"
};

const serviceIconMap: Record<string, string> = {
  "VR Industrial Safety Mastery": "/images/services/vr-ar/vr-industrial-safety-mastery.png",
  "VR産業安全習得": "/images/services/vr-ar/vr-industrial-safety-mastery.png",
  "Thành thạo An toàn Công nghiệp VR": "/images/services/vr-ar/vr-industrial-safety-mastery.png",
  "VR Technical Process Training": "/images/services/vr-ar/vr-technical-process-training.png",
  "VR技術プロセストレーニング": "/images/services/vr-ar/vr-technical-process-training.png",
  "Đào tạo Quy trình Kỹ thuậtVR": "/images/services/vr-ar/vr-technical-process-training.png",
  "AR Intelligent Maintenance Support": "/images/services/vr-ar/ar-intelligent-maintenance-support.png",
  "ARインテリジェントメンテナンスサポート": "/images/services/vr-ar/ar-intelligent-maintenance-support.png",
  "Hỗ trợ Bảo trì Thông minh AR": "/images/services/vr-ar/ar-intelligent-maintenance-support.png",
  "Smart Factory Process Simulation": "/images/services/vr-ar/smart-factory-process-simulation.png",
  "スマートファクトリープロセスシミュレーション": "/images/services/vr-ar/smart-factory-process-simulation.png",
  "Mô phỏng Quy trình Nhà máy Thông minh": "/images/services/vr-ar/smart-factory-process-simulation.png"
};

const coreTechnologies = [
  { name: "AR", logo: "/images/services/vr-ar/tech-ar.png" },
  { name: "VR", logo: "/images/services/vr-ar/tech-vr.png" },
  { name: "XR", logo: "/images/services/vr-ar/tech-xr.png" },
  { name: "Three.js", logo: "/images/services/vr-ar/tech-threejs.png" },
  { name: "Unity", logo: "/images/services/vr-ar/tech-unity.png" },
  { name: "Unreal Engine", logo: "/images/services/vr-ar/tech-unreal.png" }
];

const techEngineImages: Record<string, string> = {
  "3D MODELING": "/images/services/vr-ar/tech-engine-3d-modeling.png",
  "3Dモデリング": "/images/services/vr-ar/tech-engine-3d-modeling.png",
  "MÔ HÌNH 3D": "/images/services/vr-ar/tech-engine-3d-modeling.png",
  "3D INTERACTION & VR TRAINING": "/images/services/vr-ar/tech-engine-vr-training.png",
  "3DインタラクションおよびVRトレーニング": "/images/services/vr-ar/tech-engine-vr-training.png",
  "TƯƠNG TÁC 3D & ĐÀO TẠO VR": "/images/services/vr-ar/tech-engine-vr-training.png",
  "3D ANIMATION": "/images/services/vr-ar/tech-engine-animation.png",
  "3Dアニメーション": "/images/services/vr-ar/tech-engine-animation.png",
  "HOẠT HÌNH 3D": "/images/services/vr-ar/tech-engine-animation.png",
  "UX/UI DESIGN": "/images/services/vr-ar/tech-engine-ux-ui.png",
  "UX/UIデザイン": "/images/services/vr-ar/tech-engine-ux-ui.png",
  "THIẾT KẾ UX/UI": "/images/services/vr-ar/tech-engine-ux-ui.png"
};

export function VrArContent({ whyVaix, ourServices, coreTechnologies: coreTech, techEngine }: VrArContentProps) {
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
                icon={iconMap[item.title] || "/images/services/vr-ar/risk-free-safety-mastery.png"}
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
                  icon={serviceIconMap[item.title] || "/images/services/vr-ar/vr-industrial-safety-mastery.png"}
                  iconAlt={item.title}
                  className="mb-6"
                />

                {/* Details list below the card */}
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {item.focus && (
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span><strong>Focus:</strong> {item.focus}</span>
                    </li>
                  )}
                  {item.content && (
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span><strong>Content:</strong> {item.content}</span>
                    </li>
                  )}
                  {item.benefit && (
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span><strong>Benefit:</strong> {item.benefit}</span>
                    </li>
                  )}
                  {item.howItWorks && (
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span><strong>How It Works:</strong> {item.howItWorks}</span>
                    </li>
                  )}
                  {item.application && (
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span><strong>Application:</strong> {item.application}</span>
                    </li>
                  )}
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
              {coreTech.title}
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
              {techEngine.title}
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {techEngine.items.map((item, index) => (
              <FadeIn key={item.title} direction="up" delay={index * 0.1}>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Image */}
                    <div className="flex items-center justify-center">
                      <div className="relative w-full max-w-[200px] aspect-video rounded-lg overflow-hidden bg-white/5">
                        <Image
                          src={techEngineImages[item.title] || "/images/services/vr-ar/tech-engine-3d-modeling.png"}
                          alt={item.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col justify-center">
                      <h3 className="text-lg font-bold text-white mb-4" dangerouslySetInnerHTML={{ __html: item.title }} />
                      <ul className="space-y-1">
                        {item.tools.map((tool, idx) => (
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
