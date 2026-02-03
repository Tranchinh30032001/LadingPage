export interface Service {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  heroImage: string;
  // SEO metadata
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export const services: Service[] = [
  {
    slug: "offshore",
    title: "Offshore Development Center",
    href: "/services/offshore",
    shortTitle: "ODC",
    heroSubtitle:
      "Dedicated talents mostly from HUST, breaking down language and geographical barriers",
    heroDescription:
      "We provide high-quality ODC services that help to scale your tech teams seamlessly while meeting the rigorous quality and security standards. By acting as a dedicated extension of your in-house team, we serve as a reliable strategic partner committed to your long-term growth and success.",
    heroImage: "/images/services/offshore/offshore-hero.png",
    seo: {
      title: "Offshore Development Center (ODC) Services | VAIX",
      description:
        "Build your dedicated development team in Vietnam. Cost-effective offshore software development with skilled engineers.",
      keywords: ["offshore development", "ODC", "dedicated team", "Vietnam developers"]
    }
  },
  {
    slug: "web-development",
    title: "Web & Web App Development",
    href: "/services/web-development",
    shortTitle: "Web Development",
    heroSubtitle: "Flexible Web Solutions & Specialized Kintone Customization",
    heroDescription:
      "We deliver flexible, secure web applications and specialized Kintone customizations tailored to your specific business workflows. Our focus on stability and continuous improvement ensures your systems remain reliable, efficient, and sustainable for the long term.",
    heroImage: "/images/services/web-development/web-development-hero.png",
    seo: {
      title: "Web & Web App Development Services | VAIX",
      description:
        "Custom web application development using React, Next.js, and modern technologies. Scalable and performant solutions.",
      keywords: ["web development", "web app", "React", "Next.js", "custom software"]
    }
  },
  {
    slug: "mobile-app",
    title: "Mobile App Development",
    href: "/services/mobile-app",
    shortTitle: "Mobile App",
    heroSubtitle: "Create Engaging Mobile Experiences for iOS & Android",
    heroDescription:
      "Native and cross-platform mobile applications built with React Native and Flutter. We create intuitive, performant apps that engage users and drive business results.",
    heroImage: "/images/services/mobile-app/mobile-app-hero.png",
    seo: {
      title: "Mobile App Development Services | VAIX",
      description:
        "iOS and Android app development. Native and cross-platform solutions using React Native and Flutter.",
      keywords: ["mobile app", "iOS development", "Android development", "React Native", "Flutter"]
    }
  },
  {
    slug: "erp-mes",
    title: "ERP・MES Development",
    href: "/services/erp-mes",
    shortTitle: "ERP/MES",
    heroSubtitle: "Streamline Your Business Operations with Custom Solutions",
    heroDescription:
      "Enterprise resource planning and manufacturing execution systems tailored to your business. We optimize workflows, improve efficiency, and provide real-time visibility into your operations.",
    heroImage: "/images/services/erp-mes/erp-mes-hero.png",
    seo: {
      title: "ERP & MES Development Services | VAIX",
      description:
        "Custom ERP and MES solutions for manufacturing and enterprise. Optimize your business processes.",
      keywords: ["ERP", "MES", "enterprise software", "manufacturing", "business automation"]
    }
  },
  {
    slug: "robotics",
    title: "Robotics Development",
    href: "/services/robotics",
    shortTitle: "Robotics",
    heroSubtitle: "Automate with Intelligent Robotics Solutions",
    heroDescription:
      "Advanced robotics solutions and automation systems designed for industrial applications. We develop custom robots, ROS-based systems, and intelligent automation to transform your operations.",
    heroImage: "/images/services/robotics/robotics-hero.png",
    seo: {
      title: "Robotics Development Services | VAIX",
      description:
        "Custom robotics and automation solutions. Industrial robots, ROS development, and intelligent systems.",
      keywords: ["robotics", "automation", "ROS", "industrial robots", "robot programming"]
    }
  },
  {
    slug: "ai-solutions",
    title: "AI Solutions",
    href: "/services/ai-solutions",
    shortTitle: "AI Solutions",
    heroSubtitle: "Transform Your Business with Artificial Intelligence",
    heroDescription:
      "Custom AI and machine learning solutions that drive real business value. From computer vision to NLP, predictive analytics to intelligent automation, we help you leverage the power of AI.",
    heroImage: "/images/services/ai-solutions/ai-solutions-hero.png",
    seo: {
      title: "AI Solutions & Machine Learning Services | VAIX",
      description:
        "Custom AI and machine learning solutions. Computer vision, NLP, predictive analytics, and intelligent automation.",
      keywords: [
        "AI",
        "machine learning",
        "artificial intelligence",
        "deep learning",
        "computer vision"
      ]
    }
  },
  {
    slug: "vr-ar",
    title: "VR/AR Development",
    href: "/services/vr-ar",
    shortTitle: "VR/AR",
    heroSubtitle: "Create Immersive Virtual & Augmented Reality Experiences",
    heroDescription:
      "Immersive virtual and augmented reality solutions for training, marketing, and entertainment. We build cutting-edge XR experiences that captivate and engage your audience.",
    heroImage: "/images/services/vr-ar/vr-ar-hero.png",
    seo: {
      title: "VR/AR Development Services | VAIX",
      description:
        "Virtual reality and augmented reality development. Immersive experiences for training, marketing, and entertainment.",
      keywords: ["VR", "AR", "virtual reality", "augmented reality", "immersive", "XR"]
    }
  },
  {
    slug: "cad-cam-design",
    title: "CAD/CAM Design",
    href: "/services/cad-cam-design",
    shortTitle: "CAD/CAM",
    heroSubtitle: "Precision Engineering Design Services",
    heroDescription:
      "Professional CAD/CAM design services for manufacturing and engineering. We provide 3D modeling, mechanical design, and complete manufacturing support to bring your products to life.",
    // D:\WORK\vaix-landingpage\LandingPage\public\images\services\cad-cam-design\cad-cam-hero.png
    heroImage: "/images/services/cad-cam-design/cad-cam-hero.png",
    seo: {
      title: "CAD/CAM Design Services | VAIX",
      description:
        "Professional CAD/CAM design services. 3D modeling, mechanical design, and manufacturing support.",
      keywords: ["CAD", "CAM", "3D modeling", "mechanical design", "engineering design"]
    }
  }
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map((service) => service.slug);
}

// Navigation menu data (for Header component)
export const serviceNavItems = services.map((service) => ({
  title: service.title,
  href: `/services/${service.slug}`
}));
