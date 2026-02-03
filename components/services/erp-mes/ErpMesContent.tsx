"use client";

import { BenefitCard } from "@/components/services/cards";
import { FadeIn, ScaleIn } from "@/components/ui/motion-wrapper";
import Image from "next/image";
import { CTABannerService } from "../CTABannerService";

const whyVaixItems = [
  {
    title: "Japanese Quality Standards",
    icon: "/images/services/erp-mes/japanese-quality-standards.png",
    description: "We don't just write code: we build solutions with adherence to the highest QAQC standards required by Japanese stakeholders."
  },
  {
    title: "Deep Integration Expertise",
    icon: "/images/services/erp-mes/deep-integration-expertise.png",
    description: "We bridge the gap between IT and OT (Information Technology / Operational Technology), ensuring your ERP seamlessly to factory operations and PLCs systems."
  },
  {
    title: "Post-Launch Companion",
    icon: "/images/services/erp-mes/post-launch-companion.png",
    description: "We provide continuous support including bug fixes and upgrading after delivery."
  },
  {
    title: "Optimized Cost-to-Quality Ratio",
    icon: "/images/services/erp-mes/optimized-cost-quality.png",
    description: "High-level Vietnamese engineering talent paired with fast, agile project management (Agile/Waterfall) tailored by Japanese expectation."
  }
];

const blackHoleImageSrc = "/images/services/erp-mes/black-hole-production.png";
const ourSolutionImageSrc = "/images/services/erp-mes/out-solution.png";
const mesModuleDiagramSrc = "/images/services/erp-mes/mes-module-diagram.png";

export function ErpMesContent() {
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

      {/* What is ERP and MES? Section */}
      <section className="container py-12 md:py-16">
        <FadeIn>
          <h2 className="text-2xl font-bold text-foreground mb-8 md:text-3xl">
            What is ERP and MES?
          </h2>
        </FadeIn>

        {/* Definition */}
        <div className="space-y-6 mb-12">
          <FadeIn direction="up">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">
                Definition
              </h3>
              <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>
                  <strong className="text-foreground">ERP</strong> (Enterprise Resource Planning) is an integrated system that manages and automates core business processes such as finance, procurement, sales, inventory, and human resources. ERP provides a centralized view of business operations, enabling better data sharing, resource optimization, and decision-making across an entire organization.
                </p>
                <p>
                  <strong className="text-foreground">MES</strong> (Manufacturing Execution System) is a system that monitors, controls, and optimizes manufacturing operations at the shop floor in real-time. MES connects production planning with actual execution, ensuring accuracy, traceability, and production efficiency.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Comparison Table */}
          <FadeIn direction="up" delay={0.1}>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Comparison between ERP & MES
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-600 text-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-foreground">
                        Criteria
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-foreground">
                        ERP System
                      </th>
                      <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-foreground">
                        MES System
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3 text-muted-foreground">
                        Role
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-muted-foreground">
                        Strategic Command
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-muted-foreground">
                        Front-line Execution
                      </td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3 text-muted-foreground">
                        Time Horizon
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-muted-foreground">
                        Periodic (Days/Months)
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-muted-foreground">
                        Real-time (Seconds/Minutes)
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3 text-muted-foreground">
                        Data Touch
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-muted-foreground">
                        Financials, Orders, Logistics
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-muted-foreground">
                        Machine status, WIP Parameters
                      </td>
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3 text-muted-foreground">
                        Primary Goal
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-muted-foreground">
                        Resource & Cost Optimization
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-muted-foreground">
                        Productivity & Quality Excellence
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* The Core Challenge: The "Black Hole" in Production */}
        <FadeIn direction="up" delay={0.2}>
          <div className="mb-10">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              The Core Challenge: The &quot;Black Hole&quot; in Production
            </h3>
            
            <div className="flex flex-col items-center mb-6">
              <div className="w-full max-w-2xl rounded-lg overflow-hidden">
                <Image
                  src={blackHoleImageSrc}
                  alt="The Black Hole in Production"
                  width={800}
                  height={400}
                  className="object-contain w-full"
                />
              </div>
            </div>

            <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
              <p>
                While many Japanese manufacturers in Vietnam or abroad struggle to meet tough productivity despite having management systems in place?
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong className="text-foreground">The Information Gap:</strong> ERP knows the schedule for 1,000+ units. But if data doesn't flow, 
                  plans and realities diverge. Value is lost.
                </li>
                <li>
                  <strong className="text-foreground">Down-Line Black Hole:</strong> Physical workflow of data remains unsure when quality 
                  defects occur.
                </li>
                <li>
                  <strong className="text-foreground">Traceability Issues:</strong> Difficulty to traced manual process when defects occur: 
                  operator, time, or hidden issues.
                </li>
                <li>
                  <strong className="text-foreground">Resource Waste:</strong> Unskilled machine downtime causes detection late due to hidden issues.
                </li>
              </ul>
            </div>
          </div>
        </FadeIn>

        {/* Our Solution */}
        <FadeIn direction="up" delay={0.3}>
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Our Solution
            </h3>
            
            <div className="mb-6">
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                <strong className="text-foreground">ERP (Enterprise Resource Planning) – The Strategic Brain</strong>
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                <strong className="text-foreground">Scope:</strong> Finances, HR, Procurement, Sales, and Master Planning.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                <strong className="text-foreground">Value:</strong> Centralizes data across departments, ensuring transparency and compliance with strict Japanese accounting and management standards. It provides the &quot;big picture&quot; of the business.
              </p>
              {/* Strategic Brain Image */}
              <div className="flex items-center justify-center">
                <div className="flex justify-center">
                  <Image
                    src={ourSolutionImageSrc}
                    alt="ERP Strategic Brain"
                    width={400}
                    height={300}
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* MES (Manufacturing Execution System) – The Execution Muscle */}
        <FadeIn direction="up" delay={0.4}>
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">
              MES (Manufacturing Execution System) – The Execution Muscle
            </h3>
            
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">Scope:</strong> Bridges the gap between ERP (Planned Environment/ERP) Execution and the factory floor, real-time monitoring and Quality Control.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">Value:</strong> Directly supports Maneuver by eliminating waste (Muda), ensuring zero-defect production, and providing real-time feedback from the lines and operations.
            </p>

            <div className="space-y-8">
              {/* MES Manufacturing Resource System */}
              <div>
                <h4 className="text-base font-semibold text-foreground mb-4">
                  MES Manufacturing Resource System
                </h4>
                <div className="flex items-center justify-center">
                  <div className="flex justify-center">
                    <Image
                      src={mesModuleDiagramSrc}
                      alt="MES Module Diagram 1"
                      width={400}
                      height={300}
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* CTA Banner */}
      <CTABannerService />
    </>
  );
}
