import * as React from "react"
import { FadeIn, StaggerContainer } from "@/components/ui/motion-wrapper"


interface AboutSectionProps {
  title: string;
  paragraph1: string;
  paragraph2: string;
}

export function AboutSection({ title, paragraph1, paragraph2 }: AboutSectionProps) {
  return (
    <section id="about" className="scroll-mt-24 container">
      <FadeIn>
        <h2 className="text-2xl font-bold text-gray-700 mb-6">{title}</h2>
      </FadeIn>
      <StaggerContainer className="space-y-4 text-gray-600 text-sm leading-relaxed" staggerChildren={0.1}>
        <FadeIn>
          <p>{paragraph1}</p>
        </FadeIn>
        <FadeIn>
          <p>{paragraph2}</p>
        </FadeIn>
      </StaggerContainer>
    </section>
  )
}
