"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Image from "next/image";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  className?: string;
}

export function ServiceCard({ title, description, icon, className }: ServiceCardProps) {
  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      variants={variants}
      className={cn(
        "group flex flex-col items-center p-8 bg-[#F6F6F6] rounded-xl transition-all hover:shadow-lg text-center gap-6",
        className
      )}
    >
      <div className="h-16 w-full flex items-center justify-center">
        <h3 className="text-xl font-bold text-zinc-700 transition-colors group-hover:text-primary">
          {title}
        </h3>
      </div>

      <div className="rounded-lg bg-[#F6F6F6] transition-all">
        <Image
          src={icon || "/placeholder.svg"}
          alt={title}
          width={120}
          height={120}
          className="object-contain w-full h-full"
        />
      </div>

      <p className="text-sm text-zinc-600 leading-relaxed max-w-[280px]">
        {description}
      </p>
    </motion.div>
  );
}
