"use client";

import { BenefitCard, ServiceHighlightCard } from "@/components/services/cards";
import { FadeIn, ScaleIn } from "@/components/ui/motion-wrapper";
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

interface RoboticsContentProps {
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
  "Advanced Kinematic Mastery": "/images/services/robotics/advanced-kinematic-mastery.png",
  "高度な運動学マスタリー": "/images/services/robotics/advanced-kinematic-mastery.png",
  "Thành thạo về Động học Tiên tiến": "/images/services/robotics/advanced-kinematic-mastery.png",
  "High-Speed Accuracy": "/images/services/robotics/high-speed-accuracy.png",
  "高速精度": "/images/services/robotics/high-speed-accuracy.png",
  "Độ chính xác cao tốc": "/images/services/robotics/high-speed-accuracy.png",
  "Seamless Integration": "/images/services/robotics/seamless-integration.png",
  "シームレス統合": "/images/services/robotics/seamless-integration.png",
  "Tích hợp liền mạch": "/images/services/robotics/seamless-integration.png",
  "Robust Reliability": "/images/services/robotics/robust-reliability.png",
  "堅牢な信頼性": "/images/services/robotics/robust-reliability.png",
  "Độ tin cậy vững chắc": "/images/services/robotics/robust-reliability.png"
};

const serviceIconMap: Record<string, string> = {
  "Custom Control System Design": "/images/services/robotics/custom-control-system-design.png",
  "カスタム制御システム設計": "/images/services/robotics/custom-control-system-design.png",
  "Thiết kế Hệ thống Điều khiển Tùy chỉnh": "/images/services/robotics/custom-control-system-design.png",
  "Motion Synchronization": "/images/services/robotics/motion-synchronization.png",
  "モーション同期化": "/images/services/robotics/motion-synchronization.png",
  "Đồng bộ chuyển động": "/images/services/robotics/motion-synchronization.png",
  "Trajectory & Path Optimization": "/images/services/robotics/trajectory-path-optimization.png",
  "軌跡とパスの最適化": "/images/services/robotics/trajectory-path-optimization.png",
  "Tối ưu hóa Quỹ đạo và Đường đi": "/images/services/robotics/trajectory-path-optimization.png",
  "Firmware & Software Development": "/images/services/robotics/firmware-software-development.png",
  "ファームウェアおよびソフトウェア開発": "/images/services/robotics/firmware-software-development.png",
  "Phát triển Phần mềm nhúng và Phần mềm": "/images/services/robotics/firmware-software-development.png"
};

const iconColors = ["green", "orange", "pink", "cyan"];

export function RoboticsContent({ whyVaix, ourServices, technologies }: RoboticsContentProps) {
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
                icon={iconMap[item.title] || "/images/services/robotics/advanced-kinematic-mastery.png"}
                iconAlt={item.title}
              />
            </ScaleIn>
          ))}
        </div>
      </section>

      {/* Our Services Section */}
      <section className="container py-12 md:py-16 flex flex-col gap-8">
        <FadeIn>
          <h2 className="text-2xl font-bold text-foreground mb-8 md:text-3xl">
            {ourServices.title}
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 mt-12">
          {ourServices.items.map((item, index) => (
            <ServiceHighlightCard
              key={item.title}
              title={item.title}
              description={item.description}
              icon={serviceIconMap[item.title] || "/images/services/robotics/custom-control-system-design.png"}
              iconAlt={item.title}
              accentColor={iconColors[index % iconColors.length]}
            />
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
