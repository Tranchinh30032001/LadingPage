import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FadeIn, ScaleIn } from "@/components/ui/motion-wrapper";
import { Separator } from "../Separator";

interface HeroCareerProps {
  title1: string;
  title2: string;
  description: string;
  cta: string;
}

export function HeroCareer({ title1, title2, description, cta }: HeroCareerProps) {
  return (
    <>
      <section className="container flex flex-col items-start justify-between gap-10 py-12 md:flex-row md:gap-20 md:py-20 md:pb-[42px] bg-white">
        {/* Left Column: Text Content */}
        <div className="w-full flex flex-col items-start gap-6 md:basis-[55%] md:pt-8 lg:pt-12">
          <FadeIn delay={0.1}>
            <h1 className="flex flex-col text-3xl text-[#565656] font-bold leading-tight md:text-4xl lg:text-5xl">
              <span className="inline-flex items-end">
                {title1}
                <span className="ml-1 mb-1 size-2.5 bg-primary rounded-full md:size-3 translate-y-[-0.15em]"></span>
              </span>
              <span className="inline-flex items-end">
                {title2}
                <span className="ml-1 mb-1 size-2.5 bg-primary rounded-full md:size-3 translate-y-[-0.15em]"></span>
              </span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="max-w-[540px] text-sm text-[#565656] leading-relaxed md:text-base">
              {description}
            </p>
          </FadeIn>

          <FadeIn delay={0.5}>
            <Button
              asChild
              size="lg"
              className="mt-4 bg-primary text-[#565656] font-semibold rounded-md px-8 py-3 hover:bg-primary/90"
            >
              <Link href="/contact">{cta}</Link>
            </Button>
          </FadeIn>
        </div>

        {/* Right Column: Image */}
        <div className="w-full flex justify-center md:justify-start md:basis-[45%]">
          <ScaleIn delay={0.4} className="w-full max-w-[420px]">
            <div className="relative aspect-[419/492] w-full">
              <Image
                src="/images/careers/hero-careers.png"
                alt="Professional team member representing VAIX careers"
                fill
                className="object-contain"
                priority
                sizes="(max-width: 768px) 100vw, 420px"
              />
            </div>
          </ScaleIn>
        </div>
      </section>
      <Separator />
    </>
  );
}
