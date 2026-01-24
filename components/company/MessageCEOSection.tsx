import * as React from "react"
import { FadeIn, ScaleIn } from "@/components/ui/motion-wrapper"


export function MessageCEOSection() {
  return (
    <section id="message" className="scroll-mt-24 container">
      <FadeIn>
        <h2 className="text-2xl font-bold text-gray-700 mb-8">Message from the CEO</h2>
      </FadeIn>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        <FadeIn className="space-y-6" delay={0.1}>
          <h3 className="text-lg font-bold text-[oklch(0.646_0.222_41.116)]">
            &quot;Bridging Engineering Excellence with Client Success&quot;
          </h3>

          <div className="text-sm text-gray-600 space-y-4 leading-relaxed">
            <p>
              As the founder of VAIX, my journey began at Hanoi University of Science and Technology (HUST), where I built a solid foundation in engineering passion and technical discipline. This path led me to Japan, where I spent 10 years at leading semiconductor corporations, specializing in the development of sophisticated industrial robotics.
            </p>
            <p>
              Through a decade of working in the heart of the world's most demanding industry, I learned that technology is only as valuable as the trust it builds. This experience shaped our core philosophy: &quot;Client Success Above All.&quot;
            </p>
            <p>
              At VAIX, we don't just provide outsourcing services; we provide peace of mind. By blending the rigorous quality standards of Japan with the creative agility of Vietnamese engineers, we deliver solutions that are not only technically superior but also deeply aligned with our clients' business goals.
            </p>
            <p>
              Whether you are in Japan or Vietnam, we are committed to being your most reliable partner in the digital and automation era. We listen, we understand, and we execute with the precision of a master engineer.
            </p>
            <p className="italic pt-4">
              Hanoi, January 6th, 2026
            </p>
          </div>
        </FadeIn>

        <ScaleIn className="flex flex-col items-center" delay={0.2}>
          <div className="relative w-full aspect-[3/4] max-w-sm rounded overflow-hidden shadow-lg bg-gray-200 mb-4">
            {/* Replace with actual CEO image */}
            <div className="absolute inset-0 flex items-center justify-center text-gray-400">
              CEO Image
            </div>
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
