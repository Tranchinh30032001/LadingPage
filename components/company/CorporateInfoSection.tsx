import * as React from "react"
import { FadeIn, StaggerContainer } from "@/components/ui/motion-wrapper"


export function CorporateInfoSection() {
  return (
    <section id="corporate-info" className="scroll-mt-24 container">
      <FadeIn>
        <h2 className="text-2xl font-bold text-gray-700 mb-8">Corporate Information</h2>
      </FadeIn>

      <StaggerContainer className="border border-gray-200 rounded-lg overflow-hidden text-sm" staggerChildren={0.05}>
        <FadeIn className="grid grid-cols-[140px_1fr] md:grid-cols-[200px_1fr] border-b border-gray-100 last:border-0">
          <div className="bg-gray-50/50 p-4 font-medium text-gray-600">Company Name</div>
          <div className="p-4 text-gray-700">
            <p className="font-semibold">VAIX Vietnam Artificial Intelligence Company Limited</p>
            <p>VAIX CO., LTD</p>
          </div>
        </FadeIn>

        <FadeIn className="grid grid-cols-[140px_1fr] md:grid-cols-[200px_1fr] border-b border-gray-100 last:border-0">
          <div className="bg-gray-50/50 p-4 font-medium text-gray-600">Date of establishment</div>
          <div className="p-4 text-gray-700">November 11, 2020</div>
        </FadeIn>

        <FadeIn className="grid grid-cols-[140px_1fr] md:grid-cols-[200px_1fr] border-b border-gray-100 last:border-0">
          <div className="bg-gray-50/50 p-4 font-medium text-gray-600">Capital</div>
          <div className="p-4 text-gray-700">2 billion VND</div>
        </FadeIn>

        <FadeIn className="grid grid-cols-[140px_1fr] md:grid-cols-[200px_1fr] border-b border-gray-100 last:border-0">
          <div className="bg-gray-50/50 p-4 font-medium text-gray-600">Business</div>
          <div className="p-4 text-gray-700 space-y-1">
            <p>Software Outsourcing Services</p>
            <p>Robotics Development</p>
            <p>CAD/CAM Design</p>
          </div>
        </FadeIn>

        <FadeIn className="grid grid-cols-[140px_1fr] md:grid-cols-[200px_1fr] border-b border-gray-100 last:border-0">
          <div className="bg-gray-50/50 p-4 font-medium text-gray-600">Representative</div>
          <div className="p-4 text-gray-700">NGUYEN VIET HUNG</div>
        </FadeIn>

        <FadeIn className="grid grid-cols-[140px_1fr] md:grid-cols-[200px_1fr] border-b border-gray-100 last:border-0">
          <div className="bg-gray-50/50 p-4 font-medium text-gray-600">Headquarter</div>
          <div className="p-4 text-gray-700">No. 2A, Lane 4, Vong Thi, Tay Ho, Ha Noi, Vietnam</div>
        </FadeIn>

        <FadeIn className="grid grid-cols-[140px_1fr] md:grid-cols-[200px_1fr] border-b border-gray-100 last:border-0">
          <div className="bg-gray-50/50 p-4 font-medium text-gray-600">Branch Office</div>
          <div className="p-4 text-gray-700">
            <p>VAIX JAPAN CO., LTD</p>
            <p>Ryoka Building, 11th Floor, 4-6-2 Muromachi, Nihonbashi, Chuo-ku, Tokyo, Japan</p>
          </div>
        </FadeIn>

        <FadeIn className="grid grid-cols-[140px_1fr] md:grid-cols-[200px_1fr] border-b border-gray-100 last:border-0">
          <div className="bg-gray-50/50 p-4 font-medium text-gray-600">Tel</div>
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
          <div className="bg-gray-50/50 p-4 font-medium text-gray-600">Email</div>
          <div className="p-4 text-gray-700">contact@vaixgroup.com</div>
        </FadeIn>
      </StaggerContainer>
    </section>
  )
}
