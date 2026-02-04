"use client";

import { FadeIn, ScaleIn } from "@/components/ui/motion-wrapper";
import { BenefitCard } from "../cards";
import { CTABannerService } from "../CTABannerService";

interface WhyVaixItem {
  title: string;
  description: string;
}

interface ServiceItem {
  title: string;
  description: string;
}

interface TechnologyRow {
  domain: string;
  tools: string;
  purpose: string;
}

interface AiSolutionsContentProps {
  whyVaix: {
    title: string;
    items: WhyVaixItem[];
  };
  ourServices: {
    title: string;
    items: ServiceItem[];
  };
  technologies: {
    title: string;
    headers: string[];
    rows: TechnologyRow[];
  };
}

const iconMap: Record<string, string> = {
  "Customization at Core": "/images/services/ai-solutions/customization-core.png",
  "カスタマイゼーションが中核": "/images/services/ai-solutions/customization-core.png",
  "Tùy chỉnh là cốt lõi": "/images/services/ai-solutions/customization-core.png",
  "Rapid Deployment": "/images/services/ai-solutions/rapid-deployment.png",
  "迅速な展開": "/images/services/ai-solutions/rapid-deployment.png",
  "Triển khai nhanh chóng": "/images/services/ai-solutions/rapid-deployment.png",
  "Scalable Architecture": "/images/services/ai-solutions/scalable-architecture.png",
  "スケーラブルなアーキテクチャ": "/images/services/ai-solutions/scalable-architecture.png",
  "Kiến trúc có thể mở rộng": "/images/services/ai-solutions/scalable-architecture.png",
  "Data Security & Privacy": "/images/services/ai-solutions/data-security-privacy.png",
  "データセキュリティとプライバシー": "/images/services/ai-solutions/data-security-privacy.png",
  "Bảo mật & Quyền riêng tư Dữ liệu": "/images/services/ai-solutions/data-security-privacy.png"
};

const serviceIconMap: Record<string, string> = {
  "Advanced Computer Vision (Powered by Roboflow)": "/images/services/ai-solutions/advanced-computer-vision.png",
  "高度なコンピュータビジョン（Roboflowを活用）": "/images/services/ai-solutions/advanced-computer-vision.png",
  "Computer Vision Tiên tiến (Được hỗ trợ bởi Roboflow)": "/images/services/ai-solutions/advanced-computer-vision.png",
  "AI Chatbots": "/images/services/ai-solutions/ai-chatbots.png",
  "AIチャットボット": "/images/services/ai-solutions/ai-chatbots.png",
  "Chatbot AI": "/images/services/ai-solutions/ai-chatbots.png",
  "Customize AI solutions": "/images/services/ai-solutions/customize-ai-solutions.png",
  "カスタマイズAIソリューション": "/images/services/ai-solutions/customize-ai-solutions.png",
  "Giải pháp AI tùy chỉnh": "/images/services/ai-solutions/customize-ai-solutions.png"
};

export function AiSolutionsContent({ whyVaix, ourServices, technologies }: AiSolutionsContentProps) {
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
                icon={iconMap[item.title] || "/images/services/ai-solutions/customization-core.png"}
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

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {ourServices.items.map((item, index) => (
            <FadeIn key={item.title} direction="up" delay={index * 0.08}>
              <div className="flex flex-col items-center text-center border border-border rounded-lg p-6 h-full bg-card hover:shadow-lg transition-shadow">
                {/* Icon */}
                <div className="relative mb-6 h-24 w-24">
                  <img
                    src={serviceIconMap[item.title] || "/images/services/ai-solutions/advanced-computer-vision.png"}
                    alt={item.title}
                    className="object-contain w-full h-full"
                  />
                </div>

                {/* Title */}
                <h4 className="font-bold text-foreground text-lg mb-4">
                  {item.title}
                </h4>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Technologies Section */}
      <section className="container py-12 md:py-16">
        <FadeIn>
          <h2 className="text-2xl font-bold text-foreground mb-8 md:text-3xl">
            {technologies.title}
          </h2>
        </FadeIn>

        <FadeIn direction="up" delay={0.1}>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-600 text-sm">
              <thead>
                <tr className="bg-gray-50">
                  {technologies.headers.map((header, index) => (
                    <th key={index} className="border border-gray-300 px-4 py-3 text-left font-semibold text-foreground">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {technologies.rows.map((tech, index) => (
                  <tr key={tech.domain} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="border border-gray-300 px-4 py-3 text-muted-foreground">
                      {tech.domain}
                    </td>
                    <td className="border border-gray-300 px-4 py-3 text-muted-foreground">
                      {tech.tools}
                    </td>
                    <td className="border border-gray-300 px-4 py-3 text-muted-foreground">
                      {tech.purpose}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>
      </section>

      {/* CTA Banner */}
      <CTABannerService />
    </>
  );
}
