"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FadeIn, StaggerContainer } from "@/components/ui/motion-wrapper";
import { motion } from "framer-motion";

const capabilities = [
  {
    title: "Web & Mobile App Development",
    items: [
      "Full-stack development",
      "UI/UX Design",
      "Kintone Customization",
    ],
  },
  {
    title: "Smart Factory & AI",
    items: [
      "Roboflow-based computer vision applications",
      "AI solutions for improving production management efficiency",
      "AI Chatbots",
    ],
  },
  {
    title: "DX Solutions",
    items: [
      "ERP",
      "MES",
      "Smart Warehousing",
    ],
  },
  {
    title: "VR/AR Application",
    items: [
      "Training: Safety simulations, process training, and common error scenarios",
      "Industrial& Manufacturing: production process simulation, maintenance guidance",
    ],
  },
  {
    title: "C/C++ Programming",
    items: [
      "Windows",
      "Linux",
      "Embedded Systems",
    ],
  },
  {
    title: "FPGA Programming",
    items: [
      "VHDL & Verilog design and development",
      "DSP implementation",
      "FPGA-based embedded systems and IoT applications",
    ],
  },
];

export function CoreCapabilities() {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-20 bg-white">
      <div className="container">
        <FadeIn>
          <div className="flex flex-col items-center text-center mb-16 gap-4">
            <h2 className="text-3xl font-bold uppercase tracking-wider text-zinc-600">
              Core Capabilities
            </h2>
            <p className="text-lg font-medium text-zinc-500 max-w-3xl">
              Explore the core keywords that define our expertise: from AI-driven smart manufacturing to high-precision engineering solutions
            </p>
          </div>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {capabilities.map((cap) => (
            <motion.div
              variants={cardVariants}
              key={cap.title}
              className="bg-[#555555] rounded-lg p-8 flex flex-col items-center text-center shadow-lg"
            >
              <h3 className="text-[#1DF659] font-bold text-xl uppercase mb-8 min-h-[56px] flex items-center justify-center">
                {cap.title}
              </h3>
              <ul className="text-white space-y-2 text-sm leading-relaxed text-left w-full pl-4 list-disc marker:text-white">
                {cap.items.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </StaggerContainer>

        <FadeIn delay={0.4}>
          <div className="flex justify-center">
            <Button
              asChild
              size="lg"
              className="bg-[#1DF659] text-black hover:bg-[#1DF659]/90 font-semibold text-lg px-12 py-6 rounded-md"
            >
              <Link href="/contact">Contact us</Link>
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
