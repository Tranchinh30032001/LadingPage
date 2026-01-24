import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FadeIn, ScaleIn } from "@/components/ui/motion-wrapper";

export function Hero() {
  return (
    <section className="container flex flex-col items-center justify-between gap-10 py-12 md:flex-row md:gap-20 md:py-24">
      {/* Left Column: Text Content */}
      <div className="flex flex-1 flex-col items-start gap-6">
        <FadeIn delay={0.1}>
          <h1 className="text-4xl font-bold uppercase leading-tight text-[#1DF659] md:text-5xl lg:text-6xl">
            Empowering Industries Through Software, AI & Robotics
          </h1>
        </FadeIn>
        <FadeIn delay={0.3}>
          <p className="max-w-[600px] text-lg text-muted-foreground md:text-xl">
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
            className="bg-[#1DF659] text-black hover:bg-[#1DF659]/90 font-semibold text-lg px-8 py-6 rounded-md"
          >
            <Link href="/contact">Contact us</Link>
          </Button>
        </FadeIn>
      </div>

      {/* Right Column: Image */}
      <div className="flex-1 w-full flex justify-end">
        <ScaleIn delay={0.4} className="w-full max-w-[600px]">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl shadow-lg">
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
  );
}
