"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FadeIn, StaggerContainer } from "@/components/ui/motion-wrapper";
import { motion } from "framer-motion";

export function CoreCapabilities({ translations }: { translations: any }) {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-10 bg-white">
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
              className="bg-[#555555] rounded-lg p-8 flex flex-col items-center text-center shadow-lg"
            >
              <h3 className="text-primary font-bold text-xl uppercase mb-8 min-h-[56px] flex items-center justify-center">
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
