"use client";

import { FadeIn, StaggerContainer } from "@/components/ui/motion-wrapper";
import { motion } from "framer-motion";

export function CoreCapabilities({ translations }: { translations: any }) {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-6 bg-white">
      <div className="container">
        <FadeIn>
          <div className="flex flex-col items-center text-center mb-16 gap-4">
            <h2 className="text-3xl font-bold uppercase text-zinc-600">
              {translations.title}
            </h2>
            <p className="text-lg font-medium text-zinc-500">
              {translations.subtitle}
            </p>
          </div>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {translations.categories.map((cap: any) => (
            <motion.div
              variants={cardVariants}
              key={cap.title}
              className="bg-[#555555] rounded-xl p-6 pb-8 flex flex-col shadow-lg min-h-[200px] cursor-pointer transition-all duration-200"
              whileHover={{
                scale: 1.03,
                y: -5,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
              }}
            >
              <h3 className="text-primary font-bold text-base uppercase mb-8 mt-2">
                {cap.title}
              </h3>
              <ul className="text-white space-y-2 text-sm leading-relaxed text-left w-full pl-4 list-disc marker:text-white">
                {cap.items.map((item: string, index: number) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
