"use client";

import {
  Globe,
  Monitor,
  Smartphone,
  Bot,
  Factory,
  Cpu,
  Glasses,
  Cog,
} from "lucide-react";
import { ServiceCard } from "./ServiceCard";
import { FadeIn, StaggerContainer } from "@/components/ui/motion-wrapper";


export function Services({ translations }: { translations: any }) {
  const services = [
    { icon: "/images/home/offshore.png" },
    { icon: "/images/home/web.png" },
    { icon: "/images/home/mobile.png" },
    { icon: "/images/home/erp.png" },
    { icon: "/images/home/robotics.png" },
    { icon: "/images/home/ai.png" },
    { icon: "/images/home/vr.png" },
    { icon: "/images/home/cad.png" },
  ];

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

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {translations.items.map((item: any, index: number) => (
            <ServiceCard
              key={item.title}
              title={item.title}
              description={item.description}
              icon={services[index].icon}
            />
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
