"use client"

import { CompanyNavigation } from "./CompanyNavigation"
import Image from "next/image"
import { FadeIn, ScaleIn } from "@/components/ui/motion-wrapper"
import { Separator } from "../Separator"


interface CompanyIntroSectionProps {
  title: string;
}

export function CompanyIntroSection({ title }: CompanyIntroSectionProps) {
  return (
    <>
      <section className="container w-[80%] mx-auto px-4 py-8 md:py-12">
        <FadeIn className="text-center mb-12">
          <h1 className="text-3xl font-bold uppercase tracking-wider text-gray-700">{title}</h1>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-24 relative">
          {/* Left Side: Image */}
          <div className="md:col-span-6 space-y-12 pl-10">
            <ScaleIn className="relative w-full h-[19.5rem] rounded-lg overflow-hidden shadow-md">
              <Image
                src="/images/company/description.png"
                alt="VAIX Company Main"
                fill
                className="object-cover"
                priority
              />
            </ScaleIn>
          </div>

          {/* Right Side: Navigation */}
          <div className="md:col-span-6 hidden md:block">
            <FadeIn delay={0.2}>
              <CompanyNavigation />
            </FadeIn>
          </div>
        </div>
      </section>
      <Separator />
    </>
  )
}
