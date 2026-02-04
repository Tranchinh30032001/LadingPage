"use client";

import { FadeIn, ScaleIn, StaggerContainer } from "@/components/ui/motion-wrapper";
import { BenefitCard, ServiceIconCard } from "../cards";
import { CTABannerService } from "../CTABannerService";

interface WhyVaixItem {
  title: string;
  description: string;
}

interface OffshoreServiceItem {
  title: string;
}

interface OffshoreContentProps {
  whatIsOdc: {
    title: string;
    definition: {
      subtitle: string;
      text: string;
    };
    whoShouldUse: {
      subtitle: string;
      text: string;
    };
    prosAndCons: {
      subtitle: string;
      pros: string;
      cons: string;
    };
  };
  whyVaix: {
    title: string;
    items: WhyVaixItem[];
  };
  offshoreServices: {
    title: string;
    items: OffshoreServiceItem[];
  };
}

const iconMap: Record<string, string> = {
  "Cost saving": "/images/services/offshore/cost-saving.png",
  "コスト削減": "/images/services/offshore/cost-saving.png",
  "Tiết kiệm chi phí": "/images/services/offshore/cost-saving.png",
  "Smooth Communication": "/images/services/offshore/smooth-communication.png",
  "スムーズなコミュニケーション": "/images/services/offshore/smooth-communication.png",
  "Giao tiếp mượt mà": "/images/services/offshore/smooth-communication.png",
  "Elite Talents": "/images/services/offshore/elite-talents.png",
  "エリート人材": "/images/services/offshore/elite-talents.png",
  "Nhân tài ưu tú": "/images/services/offshore/elite-talents.png",
  "Flexibility Scaling": "/images/services/offshore/flexibility-scaling.png",
  "柔軟なスケーリング": "/images/services/offshore/flexibility-scaling.png",
  "Mở rộng linh hoạt": "/images/services/offshore/flexibility-scaling.png"
};

const offshoreServiceIconMap: Record<string, string> = {
  "Offshore Mobile App Development": "/images/services/offshore/offshore-mobile-app.png",
  "オフショアモバイルアプリ開発": "/images/services/offshore/offshore-mobile-app.png",
  "Phát Triển Ứng Dụng Di Động Offshore": "/images/services/offshore/offshore-mobile-app.png",
  "Offshore Web & Web App Development": "/images/services/offshore/offshore-web-dev.png",
  "オフショアWeb・Webアプリ開発": "/images/services/offshore/offshore-web-dev.png",
  "Phát Triển Web & Ứng Dụng Web Offshore": "/images/services/offshore/offshore-web-dev.png",
  "Offshore ERP/MES Development": "/images/services/offshore/offshore-erp-mes.png",
  "オフショアERP/MES開発": "/images/services/offshore/offshore-erp-mes.png",
  "Phát Triển ERP/MES Offshore": "/images/services/offshore/offshore-erp-mes.png",
  "Offshore Testing": "/images/services/offshore/offshore-test.png",
  "オフショアテスティング": "/images/services/offshore/offshore-test.png",
  "Kiểm Thử Offshore": "/images/services/offshore/offshore-test.png",
  "Offshore Robotics Development": "/images/services/offshore/offshore-robo-dev.png",
  "オフショアロボティクス開発": "/images/services/offshore/offshore-robo-dev.png",
  "Phát Triển Robotics Offshore": "/images/services/offshore/offshore-robo-dev.png",
  "Offshore CAD/CAM Design": "/images/services/offshore/offshore-cad-cam.png",
  "オフショアCAD/CAM設計": "/images/services/offshore/offshore-cad-cam.png",
  "Thiết Kế CAD/CAM Offshore": "/images/services/offshore/offshore-cad-cam.png",
  "Offshore VR/AR Development": "/images/services/offshore/offshore-vr-ar.png",
  "オフショアVR/AR開発": "/images/services/offshore/offshore-vr-ar.png",
  "Phát Triển VR/AR Offshore": "/images/services/offshore/offshore-vr-ar.png",
  "Offshore AI Development": "/images/services/offshore/offshore-ai-dev.png",
  "オフショアAI開発": "/images/services/offshore/offshore-ai-dev.png",
  "Phát Triển AI Offshore": "/images/services/offshore/offshore-ai-dev.png",
  "Offshore Product Development": "/images/services/offshore/offshore-product-dev.png",
  "オフショアプロダクト開発": "/images/services/offshore/offshore-product-dev.png",
  "Phát Triển Sản Phẩm Offshore": "/images/services/offshore/offshore-product-dev.png"
};

export function OffshoreContent({ whatIsOdc, whyVaix, offshoreServices }: OffshoreContentProps) {
  return (
    <div className="bg-background">
      {/* What is ODC? Section */}
      <section className="container py-12 md:py-16">
        <FadeIn>
          <h2 className="text-2xl font-bold text-foreground mb-8 md:text-3xl">{whatIsOdc.title}</h2>
        </FadeIn>

        <StaggerContainer className="space-y-6" staggerChildren={0.15}>
          {/* Definition */}
          <FadeIn direction="up">
            <div>
              <h3 className="font-bold text-foreground mb-2">{whatIsOdc.definition.subtitle}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {whatIsOdc.definition.text}
              </p>
            </div>
          </FadeIn>

          {/* Who Should Use ODC? */}
          <FadeIn direction="up" delay={0.1}>
            <div>
              <h3 className="font-bold text-foreground mb-2">{whatIsOdc.whoShouldUse.subtitle}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {whatIsOdc.whoShouldUse.text}
              </p>
            </div>
          </FadeIn>

          {/* Pros and Cons */}
          <FadeIn direction="up" delay={0.2}>
            <div>
              <h3 className="font-bold text-foreground mb-2">{whatIsOdc.prosAndCons.subtitle}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                <span className="font-semibold text-foreground">
                  {whatIsOdc.prosAndCons.subtitle.includes('Pros') ? 'Pros:' :
                    whatIsOdc.prosAndCons.subtitle.includes('メリット') ? 'メリット：' :
                      'Ưu điểm：'}
                </span>{' '}
                {whatIsOdc.prosAndCons.pros}
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed mt-2">
                <span className="font-semibold text-foreground">
                  {whatIsOdc.prosAndCons.subtitle.includes('Cons') ? 'Cons:' :
                    whatIsOdc.prosAndCons.subtitle.includes('デメリット') ? 'デメリット：' :
                      'Nhược điểm：'}
                </span>{' '}
                {whatIsOdc.prosAndCons.cons}
              </p>
            </div>
          </FadeIn>
        </StaggerContainer>
      </section>

      {/* Why VAIX? Section */}
      <section className="container py-12 md:py-16">
        <FadeIn>
          <h2 className="text-2xl font-bold text-foreground mb-8 md:text-3xl">{whyVaix.title}</h2>
        </FadeIn>


        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyVaix.items.map((item, index) => (
            <ScaleIn key={item.title} delay={index * 0.1}>
              <BenefitCard
                title={item.title}
                description={item.description}
                icon={iconMap[item.title] || "/images/services/offshore/cost-saving.png"}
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
            {offshoreServices.title}
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {offshoreServices.items.map((service, index) => (
            <FadeIn key={service.title} delay={index * 0.08} direction="up">
              <ServiceIconCard
                title={service.title}
                icon={offshoreServiceIconMap[service.title] || "/images/services/offshore/offshore-mobile-app.png"}
              />
            </FadeIn>
          ))}
        </div>
      </section>

      <CTABannerService />
    </div>
  );
}
