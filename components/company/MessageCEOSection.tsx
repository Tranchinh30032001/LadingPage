import * as React from "react"
import { FadeIn, ScaleIn } from "@/components/ui/motion-wrapper"


export function MessageCEOSection() {
  return (
    <section id="message" className="scroll-mt-24 container">
      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Left: Message Content with Background */}
        <FadeIn className="bg-[#F6F6F6] p-6 md:p-8 rounded-lg space-y-6" delay={0.1}>
          <h2 className="text-2xl font-bold text-gray-700">Message from the CEO</h2>

          <h3 className="text-sm font-bold text-primary">
            &quot;Client Success Above All – Empowered by AI, Driven by Trust&quot;
          </h3>

          <div className="text-sm text-gray-600 space-y-4 leading-relaxed">
            <p>
              My journey began at Hanoi University of Science and Technology (HUST), where I forged a foundation in technical discipline. With 10 years of experience in Japan&apos;s semiconductor and robotics industry, I have always believed in one principle: Technology must solve real-world problems.
            </p>
            <p>
              At VAIX, we are moving beyond traditional IT outsourcing. In this new era, we integrate AI Solutions into the core of every project to enhance efficiency and create breakthrough value for our Japanese partners. We combine the rigorous precision of Japan with the high-speed AI innovation of Vietnam.
            </p>
            <p>
              Our philosophy is simple: &quot;Client Success Above All.&quot; We don&apos;t just deliver software; we deliver &quot;Peace of Mind&quot; through technical mastery and absolute reliability.
              In the age of AI, VAIX is committed to being your most trusted technical partner. We listen, we understand, and we execute with precision.
            </p>
            <p className="italic pt-4">
              Hanoi, January 6th, 2026
            </p>
          </div>
        </FadeIn>

        {/* Right: CEO Image */}
        <ScaleIn className="flex flex-col items-center justify-center" delay={0.3}>
          <div className="relative w-full aspect-[3/4] max-w-sm rounded-lg overflow-hidden shadow-lg bg-gray-200 mb-4">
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
            <h4 className="text-xl font-bold text-gray-800">NGUYEN VIET HUNG</h4>
            <p className="text-gray-600 font-medium">Founder & CEO</p>
          </div>
        </ScaleIn>
      </div>
    </section>
  )
}
