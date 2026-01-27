import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FadeIn, ScaleIn } from "@/components/ui/motion-wrapper";
import { Separator } from "../Separator";

export function Hero() {
  return (
    <>
      <section className="container flex flex-col items-start justify-between gap-10 py-12 md:flex-row md:gap-20 md:py-28 bg-white">
        {/* Left Column: Text Content - 60% width */}
        <div className="w-full flex flex-col items-start gap-6 md:basis-[55%]">
          <FadeIn delay={0.1}>
            <h1 className="text-2xl font-bold uppercase leading-tight text-primary md:text-3xl lg:text-4xl">
              Empowering Industries Through Software, AI & Robotics
            </h1>
          </FadeIn>
          <FadeIn delay={0.3}>
            <p className="max-w-[600px] text-lg text-muted-foreground mb-8">
              VAIX Group is a trusted technology hub dedicated to the Japanese market,
              driven by a strong passion for bridging the gap between complex business
              challenges and efficient technical execution. We go beyond simply
              delivering services; we partner with our clients to create long-term
              success through unwavering commitment, transparency, and top-tier
              engineering talent.
            </p>
          </FadeIn>
          <FadeIn delay={0.5}>
            <Button
              asChild
              size="lg"
              className="btn-primary"
            >
              <Link href="/contact">Contact us</Link>
            </Button>
          </FadeIn>
        </div>

        {/* Right Column: Image - 40% width */}
        <div className="w-full flex justify-end md:basis-[45%]">
          <ScaleIn delay={0.4} className="w-full max-w-[35rem]">
            <div className="relative aspect-[6/4] w-full overflow-hidden rounded-xl shadow-lg">
              <Image
                src="/hero-image.png"
                alt="Corporate team collaboration"
                fill
                className="object-cover"
                priority
              />
            </div>
          </ScaleIn>
        </div>
      </section>
      <Separator />
    </>
  );
}
