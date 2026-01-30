"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { motion } from "@/components/ui/motion-wrapper";

interface ServiceHighlightCardProps {
  title: string;
  description: string;
  icon?: string;
  iconAlt?: string;
  accentColor?: string;
  className?: string;
  iconClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
}

/**
 * ServiceHighlightCard - Card with colored accent border at top, icon, italic title, description
 * Used for highlighting key services with visual emphasis
 */
export function ServiceHighlightCard({
  title,
  description,
  icon,
  iconAlt,
  accentColor = "bg-primary",
  className,
  iconClassName,
  titleClassName,
  descriptionClassName
}: ServiceHighlightCardProps) {
  return (
    <motion.div
      className={cn(
        "flex flex-col items-center rounded-lg border border-border bg-card overflow-hidden h-full",
        className
      )}
      whileHover={{
        y: -5,
        boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)"
      }}
      transition={{ duration: 0.2 }}
    >
      {/* Accent Border Top */}
      <div className={cn("w-full h-1", accentColor)} />

      <div className="flex flex-col items-center p-6 text-center flex-1">
        {/* Icon */}
        {icon && (
          <div className={cn("relative mb-8 h-28 w-auto", iconClassName)}>
            <Image
              src={icon || "/placeholder.svg"}
              alt={iconAlt || title}
              width={140}
              height={112}
              className="object-contain h-full w-auto"
            />
          </div>
        )}

        {/* Title */}
        <h4 className={cn("font-bold italic text-foreground text-xl mb-6", titleClassName)}>
          {title}
        </h4>

        {/* Description */}
        <p className={cn("text-sm text-muted-foreground leading-relaxed", descriptionClassName)}>
          {description}
        </p>
      </div>
    </motion.div>
  );
}
