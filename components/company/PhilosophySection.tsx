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

interface PhilosophySectionProps {
  translations: {
    title: string;
    vision: { title: string; content: string };
    mission: { title: string; content: string };
    values: { title: string; value1: string; value2: string; value3: string; value4: string };
  };
}

export function PhilosophySection({ translations: t }: PhilosophySectionProps) {
  return (
    <section id="philosophy" className="scroll-mt-24 container">
      <FadeIn>
        <h2 className="text-2xl font-bold text-gray-700 mb-8">{t.title}</h2>
      </FadeIn>

      <StaggerContainer className="grid md:grid-cols-3 gap-6" staggerChildren={0.2}>
        <FadeIn>
          <PhilosophyCard title={t.vision.title} icon={ScanEye}>
            <p>{t.vision.content}</p>
          </PhilosophyCard>
        </FadeIn>

        <FadeIn>
          <PhilosophyCard title={t.mission.title} icon={Goal}>
            <p>{t.mission.content}</p>
          </PhilosophyCard>
        </FadeIn>

        <FadeIn>
          <PhilosophyCard title={t.values.title} icon={HandHeart}>
            <div className="space-y-1">
              <p>{t.values.value1}</p>
              <p>{t.values.value2}</p>
              <p>{t.values.value3}</p>
              <p>{t.values.value4}</p>
            </div>
          </PhilosophyCard>
        </FadeIn>
      </StaggerContainer>
    </section>
  )
}
