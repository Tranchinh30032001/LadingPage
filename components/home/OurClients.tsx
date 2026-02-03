'use client'

import Image from "next/image";
import { FadeIn } from "@/components/ui/motion-wrapper";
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

// Split clients into 3 rows
const row1 = clients.slice(0, 4);
const row2 = clients.slice(4, 8);
const row3 = clients.slice(8, 12);

interface InfiniteRowProps {
  items: typeof clients;
  direction?: "left" | "right";
  duration?: number;
}

function InfiniteRow({ items, direction = "left", duration = 25 }: InfiniteRowProps) {
  // Duplicate items for seamless loop
  const duplicatedItems = [...items, ...items, ...items];

  const animateX = direction === "left"
    ? [0, "-33.33%"]
    : ["-33.33%", 0];

  return (
    <div className="relative w-full overflow-hidden">
      <motion.div
        className="flex gap-4 sm:gap-6 md:gap-12"
        animate={{ x: animateX }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: duration,
            ease: "linear",
          },
        }}
      >
        {duplicatedItems.map((client, index) => (
          <motion.div
            key={`${client.name}-${index}`}
            className="flex-shrink-0 w-[140px] sm:w-[160px] md:w-[220px] h-16 sm:h-18 md:h-20 flex items-center justify-center p-2 sm:p-3 md:p-4"
            whileHover={{ scale: 1.1 }}
          >
            <Image
              src={client.src}
              alt={`${client.name} logo`}
              width={client.width}
              height={client.height}
              className="max-h-10 sm:max-h-12 md:max-h-14 w-auto object-contain"
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export function OurClients() {
  return (
    <section className="py-6 sm:py-8 md:py-10 bg-white overflow-hidden">
      <div className="container">
        <FadeIn>
          <div className="flex flex-col items-center text-center mb-8 sm:mb-10 md:mb-12 gap-3 sm:gap-4 px-4 sm:px-0">
            <h2 className="text-2xl sm:text-2xl md:text-3xl font-bold uppercase text-zinc-600">
              Our Clients
            </h2>
            <p className="text-sm sm:text-base md:text-lg font-medium text-zinc-500">
              We are proud to serve a diverse portfolio of 20+ Japanese enterprises operating across both Japan and Vietnam, spanning multiple high-tech domains such as Retails, Logistics, Health Care, Education, Semiconductors & Electronics, Precision Engineering, etc.
            </p>
          </div>
        </FadeIn>

        {/* 3 Row Infinite Carousel */}
        <div className="space-y-4 sm:space-y-6 md:space-y-8">
          <InfiniteRow items={row1} direction="left" duration={25} />
          <InfiniteRow items={row2} direction="right" duration={20} />
          <InfiniteRow items={row3} direction="left" duration={30} />
        </div>
      </div>
    </section>
  );
}
