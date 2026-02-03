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
    <section className="py-6 bg-white">
      <div className="container">
        <FadeIn>
          <div className="flex flex-col items-center text-center mb-16 gap-4">
            <h2 className="text-3xl font-bold uppercase text-zinc-600">
              Core Capabilities
            </h2>
            <p className="text-lg font-medium text-zinc-500">
              Explore the core keywords that define our expertise: from AI-driven smart manufacturing to high-precision engineering solutions
            </p>
          </div>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16 max-w-4xl mx-auto">
          {capabilities.map((cap) => (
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
              <ul className="text-white space-y-1.5 text-xs leading-relaxed pl-4 list-disc marker:text-white mb-12">
                {cap.items.map((item, index) => (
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
