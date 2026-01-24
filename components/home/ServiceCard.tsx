"use client";

import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  className?: string;
}

export function ServiceCard({ title, description, icon: Icon, className }: ServiceCardProps) {
  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      variants={variants}
      className={cn(
        "group flex flex-col items-center p-8 bg-zinc-50 rounded-xl transition-all hover:shadow-lg text-center gap-6",
        className
      )}
    >
      <div className="h-16 w-full flex items-center justify-center mb-2">
        <h3 className="text-xl font-bold text-zinc-700 transition-colors group-hover:text-[#1DF659]">
          {title}
        </h3>
      </div>

      <div className="p-4 rounded-full bg-white shadow-sm group-hover:shadow-md transition-all">
        <Icon className="h-12 w-12 text-[#1DF659]" strokeWidth={1.5} />
      </div>

      <p className="text-sm text-zinc-600 leading-relaxed max-w-[280px]">
        {description}
      </p>
    </motion.div>
  );
}
