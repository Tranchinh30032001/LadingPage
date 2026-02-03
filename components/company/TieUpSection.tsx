import * as React from "react"
import Image from "next/image"
import { FadeIn, ScaleIn } from "@/components/ui/motion-wrapper"


interface TieUpSectionProps {
  translations: {
    title: string;
    intro: string;
    imageCaptionSigning: string;
    aboutTitle: string;
    aboutDescription: string;
    business1: string;
    business2: string;
    business3: string;
    business4: string;
    learnMore: string;
    websiteLink: string;
  };
}

export function TieUpSection({ translations: t }: TieUpSectionProps) {
  return (
    <section id="tie-up" className="scroll-mt-24 container">
      <FadeIn>
        <h2 className="text-2xl font-bold text-gray-700 mb-6">{t.title}</h2>
      </FadeIn>

      <div className="space-y-8 text-sm text-gray-600 leading-relaxed">
        <FadeIn delay={0.1}>
          <p>{t.intro}</p>
        </FadeIn>

        <ScaleIn className="space-y-2" delay={0.2}>
          <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden shadow-sm">
            <Image
              src="/images/company/Signing Ceremony in 2020.png"
              alt="Signing Ceremony in 2020"
              fill
              className="object-cover"
            />
          </div>
          <p className="text-center text-gray-500 text-xs mt-2">{t.imageCaptionSigning}</p>
        </ScaleIn>

        <div className="space-y-4">
          <FadeIn delay={0.3}>
            <h3 className="text-lg font-bold text-gray-700">{t.aboutTitle}</h3>
          </FadeIn>

          <ScaleIn className="relative w-full aspect-[2/1] rounded-lg overflow-hidden shadow-sm" delay={0.4}>
            <Image
              src="/images/company/About Systems Nakashima Company.png"
              alt="Systems Nakashima Office"
              fill
              className="object-cover"
            />
          </ScaleIn>

          <FadeIn delay={0.5}>
            <p>{t.aboutDescription}</p>
          </FadeIn>

          <FadeIn delay={0.6}>
            <ol className="list-decimal pl-5 space-y-1">
              <li>{t.business1}</li>
              <li>{t.business2}</li>
              <li>{t.business3}</li>
              <li>{t.business4}</li>
            </ol>
          </FadeIn>

          <FadeIn delay={0.7} className="pt-2">
            <p>
              {t.learnMore} <a href="#" className="underline hover:text-green-600 transition-colors">{t.websiteLink}</a>.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
