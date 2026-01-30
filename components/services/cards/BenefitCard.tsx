"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { motion } from "@/components/ui/motion-wrapper";

interface BenefitCardProps {
  title: string;
  description: string;
  icon?: string;
  iconAlt?: string;
  className?: string;
  iconClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
}

/**
 * BenefitCard - Card with title at top, icon in middle, description at bottom
 * Used for displaying benefits/advantages with square icons
 */
export function BenefitCard({
  title,
  description,
  icon,
  iconAlt,
  className,
  iconClassName,
  titleClassName,
  descriptionClassName
}: BenefitCardProps) {
  return (
    <motion.div
      className={cn(
        "flex flex-col items-center rounded-lg p-6 pb-12 text-center h-full bg-[#F5F5F5]",
        className
      )}
      whileHover={{
        y: -5,
        boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)"
      }}
      transition={{ duration: 0.2 }}
    >
      {/* Title */}
      <h4 className={cn("font-bold text-foreground text-base mb-6 h-10", titleClassName)}>
        {title}
      </h4>

      {/* Icon */}
      {icon && (
        <div className={cn("relative mb-6 h-20 w-20", iconClassName)}>
          <Image
            src={icon || "/placeholder.svg"}
            alt={iconAlt || title}
            fill
            sizes="64"
            className="object-contain"
          />
        </div>
      )}

      {/* Description */}
      <p
        className={cn("text-sm text-muted-foreground leading-relaxed mb-16", descriptionClassName)}
      >
        {description}
      </p>
    </motion.div>
  );
}
