import * as React from "react"
import { ScanEye, Goal, HandHeart } from 'lucide-react';
import { FadeIn, StaggerContainer } from "@/components/ui/motion-wrapper"


function PhilosophyCard({ title, icon: Icon, children }: { title: string, icon: any, children: React.ReactNode }) {
  return (
    <div className="bg-gray-50/50 rounded-lg p-8 flex flex-col items-center text-center h-full">
      <h3 className="text-green-500 font-bold uppercase tracking-wide mb-6">{title}</h3>
      <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mb-6 text-green-500">
        <Icon size={40} strokeWidth={1.5} />
      </div>
      <div className="text-sm text-gray-600 leading-relaxed font-medium">
        {children}
      </div>
    </div>
  )
}

export function PhilosophySection() {
  return (
    <section id="philosophy" className="scroll-mt-24 container">
      <FadeIn>
        <h2 className="text-2xl font-bold text-gray-700 mb-8">Our Philosophy</h2>
      </FadeIn>

      <StaggerContainer className="grid md:grid-cols-3 gap-6" staggerChildren={0.2}>
        <FadeIn>
          <PhilosophyCard title="VISION" icon={ScanEye}>
            <p>
              To provide high-precision engineering and software solutions that bridge the technical gap between Japan and Vietnam, delivering &quot;Japan-quality&quot; reliability with &quot;Agile-Vietnam&quot; speed.
            </p>
          </PhilosophyCard>
        </FadeIn>

        <FadeIn>
          <PhilosophyCard title="MISSION" icon={Goal}>
            <p>
              To become the most trusted specialized partner for Japanese enterprises in the Semiconductor and Automation industries, recognized not by our size, but by the complexity of the challenges we solve.
            </p>
          </PhilosophyCard>
        </FadeIn>

        <FadeIn>
          <PhilosophyCard title="VALUES" icon={HandHeart}>
            <div className="space-y-1">
              <p>Monozukuri Mindset</p>
              <p>Deep Support</p>
              <p>Integrity & Transparency</p>
              <p>HUST Excellence</p>
            </div>
          </PhilosophyCard>
        </FadeIn>
      </StaggerContainer>
    </section>
  )
}
