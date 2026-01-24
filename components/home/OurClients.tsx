'use client'

import Image from "next/image";
import { FadeIn, StaggerContainer } from "@/components/ui/motion-wrapper";
import { motion } from "framer-motion";

const clients = [
  { name: "Nakashima", src: "/images/home/nakashima.svg", width: 220, height: 40 },
  { name: "Growth X", src: "/images/home/grow.svg", width: 180, height: 40 },
  { name: "Tazmo", src: "/images/home/tazmo.png", width: 200, height: 40 },
  { name: "Sanyo", src: "/images/home/image5.png", width: 220, height: 50 },
  { name: "Kiraboshi", src: "/images/home/image4.svg", width: 200, height: 45 },
  { name: "Shigemasa", src: "/images/home/shigemasa.png", width: 180, height: 45 },
  { name: "SNC", src: "/images/home/snc.png", width: 180, height: 45 },
  { name: "C&C", src: "/images/home/c&c.png", width: 160, height: 50 },
  { name: "NICS", src: "/images/home/nics.svg", width: 180, height: 50 },
  { name: "NVC", src: "/images/home/ncv.png", width: 160, height: 60 },
  { name: "Mintame", src: "/images/home/image9.png", width: 220, height: 40 },
  { name: "Antech", src: "/images/home/antech.svg", width: 180, height: 45 },
];

export function OurClients() {
  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-20 bg-zinc-50">
      <div className="container">
        <FadeIn>
          <div className="flex flex-col items-center text-center mb-16 gap-4">
            <h2 className="text-3xl font-bold uppercase tracking-wider text-zinc-600">
              Our Clients
            </h2>
            <p className="text-lg font-medium text-zinc-500 max-w-4xl">
              We are proud to serve a diverse portfolio of 20+ Japanese enterprises operating across both Japan and Vietnam, spanning multiple high-tech domains such as Retails, Logistics, Health Care, Education, Semiconductors & Electronics, Precision Engineering, etc.
            </p>
          </div>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-12 items-center justify-items-center">
          {clients.map((client) => (
            <motion.div
              variants={itemVariants}
              key={client.name}
              className="relative w-full h-24 flex items-center justify-center p-4 grayscale transition-all duration-300 hover:grayscale-0 hover:scale-105"
            >
              <Image
                src={client.src}
                alt={`${client.name} logo`}
                width={client.width}
                height={client.height}
                className="max-h-16 w-auto object-contain"
              />
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
