"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface ServiceIconCardProps {
  title: string;
  icon: string;
  iconAlt?: string;
  className?: string;
  iconClassName?: string;
  titleClassName?: string;
  cardClassName?: string;
}

export function ServiceIconCard({
  title,
  icon,
  iconAlt,
  className,
  iconClassName,
  titleClassName,
  cardClassName,
}: ServiceIconCardProps) {
  return (
    <motion.div
      whileHover={{
        y: -6,
      }}
      transition={{ duration: 0.25 }}
      className={cn(
        "relative flex h-full flex-col items-center text-center",
        className
      )}
    >
      {/* Icon - positioned above the card */}
      <div
        className={cn(
          "relative z-10 mb-[-40px] flex h-24 w-24 items-center justify-center",
          iconClassName
        )}
      >
        <Image
          src={icon || "/placeholder.svg"}
          alt={iconAlt || title}
          width={96}
          height={96}
          className="object-contain"
        />
      </div>

      {/* Card body with notched border effect */}
      <div
        className={cn(
          "relative flex h-full w-full flex-col items-center justify-center rounded-[28px] border-2 border-muted bg-background px-6 pb-10 pt-16",
          cardClassName
        )}
      >
        {/* Top border with gap for icon */}
        <span className="pointer-events-none absolute left-[28px] right-[28px] top-[-2px] h-[2px] bg-background" />

        {/* Left curved border */}
        <span className="pointer-events-none absolute left-[-2px] top-[28px] h-[calc(100%-56px)] w-[2px] rounded-full bg-muted" />

        {/* Right curved border */}
        <span className="pointer-events-none absolute right-[-2px] top-[28px] h-[calc(100%-56px)] w-[2px] rounded-full bg-muted" />

        {/* Title */}
        <h4
          className={cn(
            "text-lg font-bold leading-snug text-foreground",
            titleClassName
          )}
        >
          {title}
        </h4>
      </div>
    </motion.div>
  );
}
