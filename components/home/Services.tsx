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

const services = [
  // ... (items unchanged, using multi replace or standard replace on the file structure)
  // Since I can't put comments inside the JSON array in target content, I will target the imports and the component function body.
  // Wait, I need to match the exact content. I will replace the component function part.
  {
    title: "Offshore Development Center",
    description:
      "A dedicated team of managers and developers who have been handpicked to complement the client's skill set and culture.",
    icon: Globe,
  },
  {
    title: "Web & Web Application Development",
    description:
      "We offer end-to-end services from planning sitemap and wire-frame, design page layouts to actual implementation and maintenance.",
    icon: Monitor,
  },
  {
    title: "Mobile Application Development",
    description:
      "We build native, hybrid, and cross-platform apps that run on all major operating systems like iOS, Android, Window Phone, etc.",
    icon: Smartphone,
  },
  {
    title: "AI Solutions",
    description:
      "We empower enterprises with cutting-edge AI integration to automate complex tasks, optimize manufacturing workflows, and drive data-led decision making.",
    icon: Bot,
  },
  {
    title: "ERP • MES Development",
    description:
      "We assist you in digital transformation by ensuring real-time data visibility and optimized resource management",
    icon: Factory,
  },
  {
    title: "Robotics Development",
    description:
      "We provide cutting-edge control solutions for 4-axis and 5-axis industrial robots, ensuring seamless motion synchronization and high-speed accuracy",
    icon: Cpu,
  },
  {
    title: "VR/AR Development",
    description:
      "We deliver immersive XR solutions that transform industrial training and operational guidance into high-fidelity, interactive digital experiences",
    icon: Glasses,
  },
  {
    title: "CAD/CAM Design",
    description:
      "Our expert CAD/CAM solutions are designed to streamline your product development lifecycle, reducing material waste and accelerating time-to-market.",
    icon: Cog,
  },
];

export function Services() {
  return (
    <section className="py-20 bg-white">
      <div className="container">
        <FadeIn>
          <div className="flex flex-col items-center text-center mb-16 gap-4">
            <h2 className="text-3xl font-bold uppercase tracking-wider text-zinc-600">
              Services
            </h2>
            <p className="text-lg font-medium text-zinc-500 max-w-2xl">
              Innovating Software, Robotics, and Industrial Solutions Beyond Boundaries
            </p>
          </div>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
