import type { ReactNode } from "react";

interface BenefitCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export function BenefitCard({ icon, title, description }: BenefitCardProps) {
  return (
    <div className="flex flex-col items-start gap-4">
      {/* Icon */}
      <div className="flex-shrink-0 w-[83px] h-[64.24px]">{icon}</div>

      {/* Content */}
      <div className="flex flex-col gap-2">
        <h3 className="text-base font-semibold text-[#4A4A4A]">{title}</h3>
        <p className="text-sm text-[#7A7A7A] leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

// Example Healthcare Icon matching the design
export function HealthcareIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Leaves */}
      <path d="M20 8C20 8 12 2 6 8C0 14 6 22 6 22C6 22 8 16 14 12C20 8 20 8 20 8Z" fill="#8BC34A" />
      <path
        d="M20 8C20 8 28 2 34 8C40 14 34 22 34 22C34 22 32 16 26 12C20 8 20 8 20 8Z"
        fill="#4CAF50"
      />
      {/* Medical cross circle */}
      <circle cx="20" cy="26" r="12" fill="#E8F5E9" stroke="#4CAF50" strokeWidth="1" />
      <path d="M17 26H23M20 23V29" stroke="#4CAF50" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
