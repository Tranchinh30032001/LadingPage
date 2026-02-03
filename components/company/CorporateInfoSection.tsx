import * as React from "react"
import { FadeIn, StaggerContainer } from "@/components/ui/motion-wrapper"


interface CorporateInfoSectionProps {
  translations: {
    title: string;
    companyName: { label: string; value1: string; value2: string };
    established: { label: string; value: string };
    capital: { label: string; value: string };
    business: { label: string; value1: string; value2: string; value3: string };
    representative: { label: string; value: string };
    headquarter: { label: string; value: string };
    branch: { label: string; value1: string; value2: string };
    tel: { label: string };
    email: { label: string };
  };
}

export function CorporateInfoSection({ translations: t }: CorporateInfoSectionProps) {
  return (
    <section id="corporate-info" className="scroll-mt-24 container">
      <FadeIn>
        <h2 className="text-2xl font-bold text-gray-700 mb-8">{t.title}</h2>
      </FadeIn>

      <StaggerContainer className="border border-gray-200 rounded-lg overflow-hidden text-sm" staggerChildren={0.05}>
        <FadeIn className="grid grid-cols-[140px_1fr] md:grid-cols-[200px_1fr] border-b border-gray-100 last:border-0">
          <div className="bg-gray-50/50 p-4 font-medium text-gray-600">{t.companyName.label}</div>
          <div className="p-4 text-gray-700">
            <p className="font-semibold">{t.companyName.value1}</p>
            <p>{t.companyName.value2}</p>
          </div>
        </FadeIn>

        <FadeIn className="grid grid-cols-[140px_1fr] md:grid-cols-[200px_1fr] border-b border-gray-100 last:border-0">
          <div className="bg-gray-50/50 p-4 font-medium text-gray-600">{t.established.label}</div>
          <div className="p-4 text-gray-700">{t.established.value}</div>
        </FadeIn>

        <FadeIn className="grid grid-cols-[140px_1fr] md:grid-cols-[200px_1fr] border-b border-gray-100 last:border-0">
          <div className="bg-gray-50/50 p-4 font-medium text-gray-600">{t.capital.label}</div>
          <div className="p-4 text-gray-700">{t.capital.value}</div>
        </FadeIn>

        <FadeIn className="grid grid-cols-[140px_1fr] md:grid-cols-[200px_1fr] border-b border-gray-100 last:border-0">
          <div className="bg-gray-50/50 p-4 font-medium text-gray-600">{t.business.label}</div>
          <div className="p-4 text-gray-700 space-y-1">
            <p>{t.business.value1}</p>
            <p>{t.business.value2}</p>
            <p>{t.business.value3}</p>
          </div>
        </FadeIn>

        <FadeIn className="grid grid-cols-[140px_1fr] md:grid-cols-[200px_1fr] border-b border-gray-100 last:border-0">
          <div className="bg-gray-50/50 p-4 font-medium text-gray-600">{t.representative.label}</div>
          <div className="p-4 text-gray-700">{t.representative.value}</div>
        </FadeIn>

        <FadeIn className="grid grid-cols-[140px_1fr] md:grid-cols-[200px_1fr] border-b border-gray-100 last:border-0">
          <div className="bg-gray-50/50 p-4 font-medium text-gray-600">{t.headquarter.label}</div>
          <div className="p-4 text-gray-700">{t.headquarter.value}</div>
        </FadeIn>

        <FadeIn className="grid grid-cols-[140px_1fr] md:grid-cols-[200px_1fr] border-b border-gray-100 last:border-0">
          <div className="bg-gray-50/50 p-4 font-medium text-gray-600">{t.branch.label}</div>
          <div className="p-4 text-gray-700">
            <p>{t.branch.value1}</p>
            <p>{t.branch.value2}</p>
          </div>
        </FadeIn>

        <FadeIn className="grid grid-cols-[140px_1fr] md:grid-cols-[200px_1fr] border-b border-gray-100 last:border-0">
          <div className="bg-gray-50/50 p-4 font-medium text-gray-600">{t.tel.label}</div>
          <div className="p-4 text-gray-700 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xl">🇻🇳</span>
              <span>(+84)3-3384-6868</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xl">🇯🇵</span>
              <span>(+81)909-955-8079</span>
            </div>
          </div>
        </FadeIn>

        <FadeIn className="grid grid-cols-[140px_1fr] md:grid-cols-[200px_1fr] border-b border-gray-100 last:border-0">
          <div className="bg-gray-50/50 p-4 font-medium text-gray-600">{t.email.label}</div>
          <div className="p-4 text-gray-700">contact@vaixgroup.com</div>
        </FadeIn>
      </StaggerContainer>
    </section>
  )
}
