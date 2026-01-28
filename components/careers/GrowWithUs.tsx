import Image from "next/image";
import { BenefitCard } from "./BenefitCard";
import { FadeIn, StaggerContainer } from "../ui/motion-wrapper";

const benefits = [
  {
    iconSrc: "/images/careers/grow-careers2.png",
    title: "Personal Healthcare",
    description:
      "All staffs benefit from a premium health care program, they can choose a place for medical examination and treatment according to government's regulations"
  },
  {
    iconSrc: "/images/careers/grow-careers3.png",
    title: "Personal Enhancement",
    description:
      "We focus intensively on human resources and offer learning opportunities for continuous personal growth. We have training program that suits each staff."
  },
  {
    iconSrc: "/images/careers/grow-careers4.png",
    title: "Progressive Career Path",
    description:
      "We always observe and acknowledge the performance of every staff. We create equal opportunities for everyone to expand their career prospects and to move up to the positions which fit with their proven abilities."
  },
  {
    iconSrc: "/images/careers/grow-careers5.png",
    title: "Break Limit & Beyond",
    description:
      "We believe in the limitless capabilities of human intelligence and continuously strive for new technology peaks. VAIX promotes and facilitates growth so that you can always be at your best."
  }
];

export function GrowWithUs() {
  return (
    <section className="bg-[#F5F5F5] py-16 md:py-20 lg:py-24">
      <div className="container">
        {/* Header */}
        <FadeIn direction="up" delay={0.1}>
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#333] mb-4">Grow with us</h2>
            <p className="text-[#7A7A7A] max-w-3xl mx-auto text-sm md:text-base">
              We have built a nurturing working environment, where we care about your growth and
              empower you to develop your technology passions.
            </p>
          </div>
        </FadeIn>

        {/* Content */}
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          {/* Left: Growth Illustration */}
          <FadeIn direction="left" delay={0.2} className="w-full lg:w-[45%] flex justify-center">
            <div className="relative w-full max-w-[400px] aspect-square">
              <Image
                src="/images/careers/grow-careers1.png"
                alt="Growth illustration with upward arrows"
                fill
                className="object-contain"
              />
            </div>
          </FadeIn>

          {/* Right: Benefits Grid */}
          <div className="w-full lg:w-[55%]">
            <StaggerContainer
              className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10"
              staggerChildren={0.15}
            >
              {benefits.map((benefit, index) => (
                <FadeIn key={benefit.title} delay={0.3 + index * 0.1} direction="up">
                  <BenefitCard
                    icon={
                      <Image
                        src={benefit.iconSrc || "/placeholder.svg"}
                        alt={benefit.title}
                        width={48}
                        height={48}
                        className="object-contain"
                      />
                    }
                    title={benefit.title}
                    description={benefit.description}
                  />
                </FadeIn>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
