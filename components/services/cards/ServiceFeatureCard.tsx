"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { motion } from "@/components/ui/motion-wrapper";

interface ServiceFeatureCardProps {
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
 * ServiceFeatureCard - Card with icon at top, title in middle, description at bottom
 * Used for displaying service features with visual icons
 */
export function ServiceFeatureCard({
  title,
  description,
  icon,
  iconAlt,
  className,
  iconClassName,
  titleClassName,
  descriptionClassName
}: ServiceFeatureCardProps) {
  return (
    <motion.div
      className={cn(
        "flex flex-col items-center rounded-lg border border-border bg-card p-6 pb-12 text-center h-full",
        className
      )}
      whileHover={{
        y: -5,
        boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)"
      }}
      transition={{ duration: 0.2 }}
    >
      {/* Icon */}
      {icon && (
        <div className={cn("relative mb-6 h-24 w-auto", iconClassName)}>
          <Image
            src={icon || "/placeholder.svg"}
            alt={iconAlt || title}
            width={120}
            height={96}
            className="object-contain h-full w-auto"
          />
        </div>
      )}

      {/* Title */}
      <h4 className={cn("font-bold text-foreground text-lg mb-4", titleClassName)}>{title}</h4>

      {/* Description */}
      <p className={cn("text-sm text-muted-foreground leading-relaxed", descriptionClassName)}>
        {description}
      </p>
    </motion.div>
  );
}
