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

      <div className="space-y-4">
        {technologies.map((tech, index) => (
          <div key={tech.category} className="grid grid-cols-[200px_1fr] gap-6 items-start">
            {/* Category Label with Green Bar */}
            <div className="flex items-center gap-4">
              <div className="w-2 h-full min-h-[80px] bg-primary rounded-full" />
              <div className="bg-gray-100 px-6 py-3 rounded-md">
                <p className="text-base font-medium text-foreground">{tech.category}</p>
              </div>
            </div>

            {/* Technology Grid - Fixed 7 columns */}
            <div className="grid grid-cols-7 gap-3">
              {tech.items.map((item, itemIndex) => (
                <div 
                  key={item.name} 
                  className="aspect-square bg-gray-50 border border-gray-200 rounded-lg p-2 flex items-center justify-center hover:shadow-md transition-shadow"
                >
                  <Image
                    src={item.logo}
                    alt={item.name}
                    width={50}
                    height={50}
                    className="object-contain w-full h-full"
                  />
                </div>
              ))}
              
              {/* Empty placeholder boxes to fill the grid */}
              {Array.from({ length: Math.max(0, minBoxes - tech.items.length) }).map((_, i) => (
                <div 
                  key={`empty-${i}`} 
                  className="aspect-square bg-gray-50 border border-gray-200 rounded-lg opacity-30"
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