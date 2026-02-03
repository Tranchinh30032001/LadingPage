import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FadeIn, ScaleIn } from "@/components/ui/motion-wrapper";
import { Separator } from "@/components/Separator";

interface ServiceHeroProps {
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  cta: string;
}

export function ServiceHero({
  title,
  subtitle,
  description,
  imageSrc,
  imageAlt,
  cta
}: ServiceHeroProps) {
  return (
    <>
      <section className="container flex flex-col gap-8 py-12 md:py-20 bg-background">
        {/* Top: Centered Title & Subtitle */}
        <div className="w-full flex flex-col items-center text-center gap-2 mb-5">
          <FadeIn delay={0.1}>
            <h1 className="text-2xl font-bold uppercase leading-tight text-foreground md:text-3xl lg:text-4xl text-balance">
              {title}
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg font-medium text-primary md:text-xl lg:text-2xl">
              {subtitle}
            </p>
          </FadeIn>
        </div>

        {/* Bottom: Two Column Layout */}
        <div className="w-full flex flex-col items-start justify-between gap-10 md:flex-row md:gap-16">
          {/* Left Column: Description + Button */}
          <div className="w-full flex flex-col items-start gap-6 md:basis-[55%]">
            <FadeIn delay={0.3}>
              <p className="max-w-[600px] text-base text-muted-foreground mb-10">{description}</p>
            </FadeIn>
            <FadeIn delay={0.4}>
              <Button asChild size="lg" className="btn-primary">
                <Link href="/contact">{cta}</Link>
              </Button>
            </FadeIn>
          </div>

          {/* Right Column: Image */}
          <div className="w-full flex justify-end md:basis-[45%]">
            <ScaleIn delay={0.3} className="w-full max-w-[28rem]">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg shadow-md">
                <Image
                  src={imageSrc || "/placeholder.svg"}
                  alt={imageAlt}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </ScaleIn>
          </div>
        </div>
      </section>
      <Separator />
    </>
  );
}
