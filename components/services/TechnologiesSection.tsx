"use client";

import React from 'react';
import Image from 'next/image';
import { FadeIn } from '../ui/motion-wrapper';

interface TechItem {
  name: string;
  logo: string;
}

interface TechCategory {
  category: string;
  items: TechItem[];
}

interface TechnologiesSectionProps {
  title?: string;
  description?: string;
  technologies: TechCategory[];
  minBoxes?: number;
}

const TechnologiesSection: React.FC<TechnologiesSectionProps> = ({ 
  title = "Technologies", 
  description = "Advanced technological stacks available to satisfy any development requirements from your business",
  technologies,
  minBoxes = 7
}) => {
  return (
    <section className="container py-12 md:py-16">
      <FadeIn>
        <h2 className="text-2xl font-bold text-foreground mb-4 md:text-3xl">
          {title}
        </h2>
        <p className="text-sm text-muted-foreground mb-12">
          {description}
        </p>
      </FadeIn>

      <div className="space-y-2">
        {technologies.map((tech, index) => (
          <div key={tech.category} className="flex flex-col md:flex-row gap-3">
            {/* Category Label with Green Bar */}
            <div className="flex items-center gap-4 w-full md:w-16">
              <div className="w-2 h-16 bg-primary rounded-full" />
              <p className="text-base font-medium text-foreground">{tech.category}</p>
            </div>

            {/* Technology Grid */}
            <div className="flex-1 flex flex-wrap gap-2">
              {tech.items.map((item, itemIndex) => (
                <div 
                  key={item.name} 
                  className="w-20 h-20 bg-gray-50 border border-gray-200 rounded-md p-1.5 flex items-center justify-center hover:shadow-md transition-shadow"
                >
                  <Image
                    src={item.logo}
                    alt={item.name}
                    width={60}
                    height={60}
                    className="object-contain"
                  />
                </div>
              ))}
              
              {/* Empty placeholder boxes to fill the grid */}
              {Array.from({ length: Math.max(0, minBoxes - tech.items.length) }).map((_, i) => (
                <div 
                  key={`empty-${i}`} 
                  className="w-20 h-20 min-w-[4rem] min-h-[4rem] bg-gray-50 border border-gray-200 rounded-md opacity-30"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechnologiesSection;