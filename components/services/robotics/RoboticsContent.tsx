"use client";

import { BenefitCard, ServiceHighlightCard } from "@/components/services/cards";
import { FadeIn, ScaleIn } from "@/components/ui/motion-wrapper";
import { CTABannerService } from "../CTABannerService";

const whyVaixItems = [
  {
    title: "Advanced Kinematic Mastery",
    icon: "/images/services/robotics/advanced-kinematic-mastery.png",
    description: "Specialized expertise in 6-axis and n-axis systems, ensuring fluid movement across complex spatial coordinates."
  },
  {
    title: "High-Speed Accuracy",
    icon: "/images/services/robotics/high-speed-accuracy.png",
    description: "Our controllers maintain micrometer-level precision even at peak operational velocities."
  },
  {
    title: "Seamless Integration",
    icon: "/images/services/robotics/seamless-integration.png",
    description: "Designed to plug into existing production lines with minimal downtime and maximum compatibility."
  },
  {
    title: "Robust Reliability",
    icon: "/images/services/robotics/robust-reliability.png",
    description: "Built to withstand 24/7 industrial cycles while reducing mechanical wear through optimized trajectory planning."
  }
];

const ourServicesItems = [
  {
    title: "Custom Control System Design",
    icon: "/images/services/robotics/custom-control-system-design.png",
    iconColor: "green",
    description: "Tailored architectures for specialized robots, including SCARA, Delta, and articulated 6-axis arms."
  },
  {
    title: "Motion Synchronization",
    icon: "/images/services/robotics/motion-synchronization.png",
    iconColor: "orange",
    description: "Advanced algorithms that ensure all axes work in perfect harmony, eliminating vibrations and lag."
  },
  {
    title: "Trajectory & Path Optimization",
    icon: "/images/services/robotics/trajectory-path-optimization.png",
    iconColor: "pink",
    description: "Programming intelligent paths that reduce cycle times and energy consumption."
  },
  {
    title: "Firmware & Software Development",
    icon: "/images/services/robotics/firmware-software-development.png",
    iconColor: "cyan",
    description: "Developing intuitive interfaces and real-time processing software for complex robotic tasks."
  }
];

const technologies = [
  {
    domain: "Mechanical Engineering",
    tools: "SolidWorks, Autodesk Fusion 360, CATIA",
    purpose: "3D modeling, structural analysis (FEA), and dynamic motion simulation for robotic linkages."
  },
  {
    domain: "Electrical & PCB Design",
    tools: "Altium Designer, EPLAN, KiCad",
    purpose: "Schematic design, PCB layout for custom controllers, and industrial electrical cabinet wiring."
  },
  {
    domain: "Core Programming",
    tools: "C, C++, Python, Linux (Ubuntu)",
    purpose: "High-performance firmware development, real-time processing, and AI integration for vision systems."
  },
  {
    domain: "Control Systems",
    tools: "MATLAB/Simulink, ROS/ROS2, PLC (Siemens/Beckhoff)",
    purpose: "Kinematic modeling, PID control tuning, and path planning for multi-axis synchronization."
  },
  {
    domain: "Industrial Communication",
    tools: "EtherCAT, CANopen, Modbus TCP/IP",
    purpose: "High-speed communication protocols to ensure sub-millisecond latency between axes."
  }
];

export function RoboticsContent() {
  return (
    <>
      {/* Why VAIX? Section */}
      <section className="container py-12 md:py-16">
        <FadeIn>
          <h2 className="text-2xl font-bold text-foreground mb-8 md:text-3xl">
            Why VAIX?
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyVaixItems.map((item, index) => (
            <ScaleIn key={item.title} delay={index * 0.1}>
              <BenefitCard
                title={item.title}
                description={item.description}
                icon={item.icon}
                iconAlt={item.title}
              />
            </ScaleIn>
          ))}
        </div>
      </section>

      {/* Our Services Section */}
      <section className="container py-12 md:py-16 flex flex-col gap-8">
        <FadeIn>
          <h2 className="text-2xl font-bold text-foreground mb-8 md:text-3xl">
            Our services
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 mt-12">
          {ourServicesItems.map((item, index) => (
            <ServiceHighlightCard
              key={item.title}
              title={item.title}
              description={item.description}
              icon={item.icon}
              iconAlt={item.title}
              accentColor={item.iconColor}
            />
          ))}
        </div>
      </section>

      {/* Technologies Section */}
      <section className="container py-12 md:py-16">
        <FadeIn>
          <h2 className="text-2xl font-bold text-foreground mb-8 md:text-3xl">
            Technologies
          </h2>
        </FadeIn>

        <FadeIn direction="up" delay={0.1}>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-600 text-sm">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-foreground">
                    Domain
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-foreground">
                    Tools & Technologies
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-foreground">
                    Purpose
                  </th>
                </tr>
              </thead>
              <tbody>
                {technologies.map((tech, index) => (
                  <tr key={tech.domain} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="border border-gray-300 px-4 py-3 text-muted-foreground">
                      {tech.domain}
                    </td>
                    <td className="border border-gray-300 px-4 py-3 text-muted-foreground">
                      {tech.tools}
                    </td>
                    <td className="border border-gray-300 px-4 py-3 text-muted-foreground">
                      {tech.purpose}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>
      </section>

      {/* CTA Banner */}
      <CTABannerService />
    </>
  );
}
