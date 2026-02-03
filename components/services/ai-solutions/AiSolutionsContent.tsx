import { FadeIn, ScaleIn } from "@/components/ui/motion-wrapper";
import { BenefitCard } from "../cards";
import { CTABannerService } from "../CTABannerService";

const whyVaixItems = [
  {
    title: "Customization at Core",
    icon: "/images/services/ai-solutions/customization-core.png",
    description: "We build models tailored specifically to your industry’s data and challenges."
  },
  {
    title: "Rapid Deployment",
    icon: "/images/services/ai-solutions/rapid-deployment.png",
    description: "By leveraging proven frameworks like Roboflow and advanced LLM architectures, we move from Proof of Concept (PoC) to production in record time"
  },
  {
    title: "Scalable Architecture",
    icon: "/images/services/ai-solutions/scalable-architecture.png",
    description: "Our solutions are designed to grow with your business, ensuring high performance whether you are processing ten images or ten million."
  },
  {
    title: "Data Security & Privacy",
    icon: "/images/services/ai-solutions/data-security-privacy.png",
    description: "We prioritize the integrity of your proprietary data, implementing robust encryption and local deployment options for sensitive enterprise information."
  }
];

const ourServicesItems = [
  {
    title: "Advanced Computer Vision (Powered by Roboflow)",
    icon: "/images/services/ai-solutions/advanced-computer-vision.png",
    iconColor: "blue",
    description: "Transform visual data into automated decisions. We utilize the Roboflow ecosystem to manage datasets and deploy high-accuracy models"
  },
  {
    title: "AI Chatbots",
    icon: "/images/services/ai-solutions/ai-chatbots.png",
    iconColor: "orange",
    description: "Unlock the collective knowledge of your organization. We build private, secure AI assistants that act as a \"Second Brain\" for your employees"
  },
  {
    title: "Customize AI solutions",
    icon: "/images/services/ai-solutions/customize-ai-solutions.png",
    iconColor: "pink",
    description: "Optimize your floor and supply chain with AI-driven analytics. Our solutions help you move from reactive to proactive management."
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

export function AiSolutionsContent() {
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
       <section className="container py-12 md:py-16">
         <FadeIn>
           <h2 className="text-2xl font-bold text-foreground mb-8 md:text-3xl">
             Our services
           </h2>
         </FadeIn>
 
         <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
           {ourServicesItems.map((item, index) => (
             <FadeIn key={item.title} direction="up" delay={index * 0.08}>
               <div className="flex flex-col items-center text-center border border-border rounded-lg p-6 h-full bg-card hover:shadow-lg transition-shadow">
                 {/* Icon */}
                 <div className="relative mb-6 h-24 w-24">
                   <img
                     src={item.icon}
                     alt={item.title}
                     className="object-contain w-full h-full"
                   />
                 </div>
 
                 {/* Title */}
                 <h4 className="font-bold text-foreground text-lg mb-4">
                   {item.title}
                 </h4>
 
                 {/* Description */}
                 <p className="text-sm text-muted-foreground leading-relaxed">
                   {item.description}
                 </p>
               </div>
             </FadeIn>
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
   )
}
