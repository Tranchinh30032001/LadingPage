import * as React from "react"
import { FadeIn, ScaleIn } from "@/components/ui/motion-wrapper"
import Image from "next/image";


interface MessageCEOSectionProps {
  title: string;
  subtitle: string;
  paragraph1: string;
  paragraph2: string;
  paragraph3: string;
  date: string;
  ceoName: string;
  ceoTitle: string;
}

export function MessageCEOSection({
  title,
  subtitle,
  paragraph1,
  paragraph2,
  paragraph3,
  date,
  ceoName,
  ceoTitle
}: MessageCEOSectionProps) {
  return (
    <section id="message" className="scroll-mt-24 container">
      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Left: Message Content with Background */}
        <FadeIn className="bg-[#F6F6F6] p-6 md:p-8 rounded-lg space-y-6" delay={0.1}>
          <h2 className="text-2xl font-bold text-gray-700">{title}</h2>

          <h3 className="text-sm font-bold text-primary">
            {subtitle}
          </h3>

          <div className="text-sm text-gray-600 space-y-4 leading-relaxed">
            <p>{paragraph1}</p>
            <p>{paragraph2}</p>
            <p>{paragraph3}</p>
            <p className="italic pt-4">{date}</p>
          </div>
        </FadeIn>

        {/* Right: CEO Image */}
        <ScaleIn className="flex flex-col items-center justify-center" delay={0.3}>
          <div className="relative w-full aspect-[3/4] max-w-sm rounded-lg overflow-hidden shadow-lg bg-gray-200 mb-4">
            <Image
              src="/images/company/CEO.jpg"
              alt={ceoName}
              fill
              className="object-cover"
              priority
            />

            {/* Replace with actual CEO image */}
            {/* <Image
              src="/hero-image.png"
              alt="Corporate team collaboration"
              fill
              className="object-cover"
              priority
            /> */}
          </div>
          <div className="text-center">
            <h4 className="text-xl font-bold text-gray-800">{ceoName}</h4>
            <p className="text-gray-600 font-medium">{ceoTitle}</p>
          </div>
        </ScaleIn>
      </div>
    </section>
  )
}
