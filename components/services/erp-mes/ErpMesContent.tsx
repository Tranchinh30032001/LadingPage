"use client";

import { BenefitCard } from "@/components/services/cards";
import { FadeIn, ScaleIn } from "@/components/ui/motion-wrapper";
import Image from "next/image";
import { CTABannerService } from "../CTABannerService";

interface WhyVaixItem {
  title: string;
  description: string;
}

interface IssueItem {
  title: string;
  text: string;
}

interface ComparisonRow {
  criteria: string;
  erp: string;
  mes: string;
}

interface ErpMesContentProps {
  whyVaix: {
    title: string;
    items: WhyVaixItem[];
  };
  whatIsErpMes: {
    title: string;
    definition: {
      subtitle: string;
      erp: string;
      mes: string;
    };
    comparison: {
      subtitle: string;
      headers: string[];
      rows: ComparisonRow[];
    };
    challenge: {
      subtitle: string;
      description: string;
      issues: IssueItem[];
    };
    solution: {
      subtitle: string;
      erp: {
        title: string;
        scope: string;
        value: string;
      };
      mes: {
        title: string;
        scope: string;
        value: string;
        moduleTitle: string;
      };
    };
  };
}

const iconMap: Record<string, string> = {
  "Japanese Quality Standards": "/images/services/erp-mes/japanese-quality-standards.png",
  "日本品質基準": "/images/services/erp-mes/japanese-quality-standards.png",
  "Tiêu Chuẩn Chất Lượng Nhật Bản": "/images/services/erp-mes/japanese-quality-standards.png",
  "Deep Integration Expertise": "/images/services/erp-mes/deep-integration-expertise.png",
  "深い統合専門知識": "/images/services/erp-mes/deep-integration-expertise.png",
  "Chuyên Môn Tích Hợp Sâu": "/images/services/erp-mes/deep-integration-expertise.png",
  "Post-Launch Companion": "/images/services/erp-mes/post-launch-companion.png",
  "ローンチ後のパートナー": "/images/services/erp-mes/post-launch-companion.png",
  "Đồng hành sau ra mắt": "/images/services/erp-mes/post-launch-companion.png",
  "Optimized Cost-to-Quality Ratio": "/images/services/erp-mes/optimized-cost-quality.png",
  "コスト対品質比の最適化": "/images/services/erp-mes/optimized-cost-quality.png",
  "Tỷ Lệ Chi Phí-Chất Lượng Tối Ưu": "/images/services/erp-mes/optimized-cost-quality.png"
};

const blackHoleImageSrc = "/images/services/erp-mes/black-hole-production.png";
const ourSolutionImageSrc = "/images/services/erp-mes/out-solution.png";
const mesModuleDiagramSrc = "/images/services/erp-mes/mes-module-diagram.png";

export function ErpMesContent({ whyVaix, whatIsErpMes }: ErpMesContentProps) {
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
                icon={iconMap[item.title] || "/images/services/erp-mes/japanese-quality-standards.png"}
                iconAlt={item.title}
              />
            </ScaleIn>
          ))}
        </div>
      </section>

      {/* What is ERP and MES? Section */}
      <section className="container py-12 md:py-16">
        <FadeIn>
          <h2 className="text-2xl font-bold text-foreground mb-8 md:text-3xl">
            {whatIsErpMes.title}
          </h2>
        </FadeIn>

        {/* Definition */}
        <div className="space-y-6 mb-12">
          <FadeIn direction="up">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">
                {whatIsErpMes.definition.subtitle}
              </h3>
              <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>
                  <strong className="text-foreground">ERP</strong> {whatIsErpMes.definition.erp}
                </p>
                <p>
                  <strong className="text-foreground">MES</strong> {whatIsErpMes.definition.mes}
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Comparison Table */}
          <FadeIn direction="up" delay={0.1}>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">
                {whatIsErpMes.comparison.subtitle}
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-600 text-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      {whatIsErpMes.comparison.headers.map((header, index) => (
                        <th key={index} className="border border-gray-300 px-4 py-3 text-left font-semibold text-foreground">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {whatIsErpMes.comparison.rows.map((row, index) => (
                      <tr key={index} className={index % 2 === 0 ? '' : 'bg-gray-50'}>
                        <td className="border border-gray-300 px-4 py-3 text-muted-foreground">
                          {row.criteria}
                        </td>
                        <td className="border border-gray-300 px-4 py-3 text-muted-foreground">
                          {row.erp}
                        </td>
                        <td className="border border-gray-300 px-4 py-3 text-muted-foreground">
                          {row.mes}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* The Core Challenge: The "Black Hole" in Production */}
        <FadeIn direction="up" delay={0.2}>
          <div className="mb-10">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              {whatIsErpMes.challenge.subtitle}
            </h3>

            <div className="flex flex-col items-center mb-6">
              <div className="w-full max-w-2xl rounded-lg overflow-hidden">
                <Image
                  src={blackHoleImageSrc}
                  alt={whatIsErpMes.challenge.subtitle}
                  width={800}
                  height={400}
                  className="object-contain w-full"
                />
              </div>
            </div>

            <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
              <p>
                {whatIsErpMes.challenge.description}
              </p>
              <ul className="list-disc pl-6 space-y-2">
                {whatIsErpMes.challenge.issues.map((issue, index) => (
                  <li key={index}>
                    <strong className="text-foreground">{issue.title}:</strong> {issue.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeIn>

        {/* Our Solution */}
        <FadeIn direction="up" delay={0.3}>
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">
              {whatIsErpMes.solution.subtitle}
            </h3>

            <div className="mb-6">
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                <strong className="text-foreground">{whatIsErpMes.solution.erp.title}</strong>
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                <strong className="text-foreground">Scope:</strong> {whatIsErpMes.solution.erp.scope}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                <strong className="text-foreground">Value:</strong> {whatIsErpMes.solution.erp.value}
              </p>
              {/* Strategic Brain Image */}
              <div className="flex items-center justify-center">
                <div className="flex justify-center">
                  <Image
                    src={ourSolutionImageSrc}
                    alt={whatIsErpMes.solution.erp.title}
                    width={400}
                    height={300}
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* MES (Manufacturing Execution System) – The Execution Muscle */}
        <FadeIn direction="up" delay={0.4}>
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">
              {whatIsErpMes.solution.mes.title}
            </h3>

            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">Scope:</strong> {whatIsErpMes.solution.mes.scope}
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">Value:</strong> {whatIsErpMes.solution.mes.value}
            </p>

            <div className="space-y-8">
              {/* MES Manufacturing Resource System */}
              <div>
                <h4 className="text-base font-semibold text-foreground mb-4">
                  {whatIsErpMes.solution.mes.moduleTitle}
                </h4>
                <div className="flex items-center justify-center">
                  <div className="flex justify-center">
                    <Image
                      src={mesModuleDiagramSrc}
                      alt={whatIsErpMes.solution.mes.moduleTitle}
                      width={400}
                      height={300}
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* CTA Banner */}
      <CTABannerService />
    </>
  );
}
