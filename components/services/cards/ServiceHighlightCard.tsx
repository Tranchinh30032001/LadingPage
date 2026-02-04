"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { motion } from "@/components/ui/motion-wrapper";

interface ServiceHighlightCardProps {
  title: string;
  description: string | string[];
  icon?: string;
  iconAlt?: string;
  accentColor?: string;
  showBullets?: boolean;
  className?: string;
  iconClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
}

/**
 * ServiceHighlightCard - Đã cập nhật layout với Icon nằm đè lên viền (Floating Icon)
 */
export function ServiceHighlightCard({
  title,
  description,
  icon,
  iconAlt,
  accentColor = "bg-primary",
  showBullets = false,
  className,
  iconClassName,
  titleClassName,
  descriptionClassName
}: ServiceHighlightCardProps) {
  // Check if description exists and is not empty
  const hasDescription = description && (
    Array.isArray(description) 
      ? description.length > 0 
      : description.trim().length > 0
  );
  
  return (
    <motion.div
      className={cn(
        "flex flex-col items-center border border-border bg-card h-full transition-shadow relative pt-16",
        "hover:shadow-lg",
        hasDescription ? "rounded-lg pb-8" : "rounded-t-lg pb-8 border-b-0", 
        className
      )}
      whileHover={{
        y: -5,
      }}
      transition={{ duration: 0.2 }}
    >

      {icon && (
        <div className={cn(
          "absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 h-24 w-24 z-10", 
          iconClassName
        )}>
          <Image
            src={icon || "/placeholder.svg"}
            alt={iconAlt || title}
            width={96}
            height={96}
            className="object-contain w-full h-full"
          />
        </div>
      )}

      <div className="flex flex-col items-center p-6 text-center flex-1 w-full">
        {/* Title */}
        <h4 className={cn("font-bold text-foreground text-lg mb-4", titleClassName)}>
          {title}
        </h4>

        {/* Description - conditional rendering based on showBullets */}
        {hasDescription && (
          <>
            {showBullets ? (
              <ul className={cn("text-sm text-muted-foreground leading-relaxed text-left w-full space-y-2 list-none", descriptionClassName)}>
                {Array.isArray(description) ? (
                  description.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="mr-2 mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))
                ) : (
                  <li className="flex items-start">
                    <span className="mr-2 mt-0.5">•</span>
                    <span>{description}</span>
                  </li>
                )}
              </ul>
            ) : (
              <p className={cn("text-sm text-muted-foreground leading-relaxed", descriptionClassName)}>
                {Array.isArray(description) ? description.join('. ') : description}
              </p>
            )}
          </>
        )}
      </div>
    </motion.div>
  );
}