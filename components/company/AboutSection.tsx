import * as React from "react"
import { FadeIn, StaggerContainer } from "@/components/ui/motion-wrapper"


export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 container">
      <FadeIn>
        <h2 className="text-2xl font-bold text-gray-700 mb-6">About VAIX Vietnam</h2>
      </FadeIn>
      <StaggerContainer className="space-y-4 text-gray-600 text-sm leading-relaxed" staggerChildren={0.1}>
        <FadeIn>
          <p>
            Established in 2020 as a joint venture with Systems Nakashima Co., Ltd, VAIX Vietnam is a boutique engineering hub dedicated to the success of Japanese enterprises. Our strength lies in an elite team of engineers, primarily alumni of Hanoi University of Science and Technology (HUST), who master both high-level technology and Japanese work ethics. We specialize in outsourcing services such as Offshore Development Centers (ODC), Web & Mobile App Development, ERP/MES, Industrial Robotics (4/5-axis control), and CAD/CAM design. By focusing on a "Small but Specialized" model, we ensure every project receives our full attention and deep technical expertise.
          </p>
        </FadeIn>
        <FadeIn>
          <p>
            At VAIX, we go beyond traditional outsourcing through our commitment to the Monozukuri spirit of craftsmanship. We don't just deliver code; we accompany our clients as a trusted partner throughout the entire development lifecycle and long-term maintenance phase. The client's satisfaction is our top priority, ensuring that our solutions are not only high-quality but also perfectly aligned with their business goals. Whether in Japan or Vietnam, VAIX is dedicated to providing personalized support and sustainable value that lasts well after project completion.
          </p>
        </FadeIn>
      </StaggerContainer>
    </section>
  )
}
