import * as React from "react"
import Image from "next/image"
import { FadeIn, ScaleIn } from "@/components/ui/motion-wrapper"


export function TieUpSection() {
  return (
    <section id="tie-up" className="scroll-mt-24 container">
      <FadeIn>
        <h2 className="text-2xl font-bold text-gray-700 mb-6">Capital Tie-up with Systems Nakashima</h2>
      </FadeIn>

      <div className="space-y-8 text-sm text-gray-600 leading-relaxed">
        <FadeIn delay={0.1}>
          <p>
            This capital tie-up brings great meaning to both organizations by merging VAIX's agile technical talent with Systems Nakashima's deep industrial expertise, creating a powerful synergy that accelerates innovation in CAD, robotics, and global digital transformation.
          </p>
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
          <p className="text-center text-gray-500 text-xs mt-2">Signing Ceremony in 2020</p>
        </ScaleIn>

        <div className="space-y-4">
          <FadeIn delay={0.3}>
            <h3 className="text-lg font-bold text-gray-700">About Systems Nakashima Company</h3>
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
            <p>
              Founded in 1985 as part of the Nakashima Group, Systems Nakashima has evolved from its roots in marine propeller design into a leader in industrial IT solutions. Driven by the philosophy of &quot;Optimal Creation,&quot; Systems Nakashima delivers sophisticated technology that solves real-world engineering and business challenges through four businesses:
            </p>
          </FadeIn>

          <FadeIn delay={0.6}>
            <ol className="list-decimal pl-5 space-y-1">
              <li>Optimal creation based on our original CAD.</li>
              <li>Optimal creation through business system development and implementation support, leveraging the Nakashima Group's manufacturing expertise.</li>
              <li>Optimal creation through flexible system development, being an early adopter of the no-code platform Kintone.</li>
              <li>Optimal creation in municipal DX, centered on our founding location of Okayama.</li>
            </ol>
          </FadeIn>

          <FadeIn delay={0.7} className="pt-2">
            <p>
              To learn more about our partner, explore the <a href="#" className="underline hover:text-green-600 transition-colors">Systems Nakashima official website</a>.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
