import Image from "next/image";
import { Button } from "@/components/ui/button";

interface JobCardProps {
  image: string;
  location: string;
  title: string;
  description: string;
  href?: string;
  isSelected?: boolean;
}

export function JobCard({
  image,
  location,
  title,
  description,
  href = "#",
  isSelected = false
}: JobCardProps) {
  return (
    <div
      className={`flex flex-col overflow-hidden rounded-lg bg-[#565656] w-full max-w-[280px] transition-all ${
        isSelected ? "" : ""
      }`}
    >
      {/* Image Section */}
      <div className="relative aspect-[280/180] w-full">
        <Image src={image || "/placeholder.svg"} alt={title} fill className="object-cover" />
      </div>

      {/* Content Section */}
      <div className="flex flex-col gap-3 p-5">
        {/* Location */}
        <p className="text-sm text-gray-300">Available in: {location}</p>

        {/* Job Title */}
        <h3 className="text-xl font-bold text-primary">{title}</h3>

        {/* Description */}
        <div className="flex flex-col gap-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-white">
            Job Description
          </p>
          <p className="text-sm text-gray-200 line-clamp-4 leading-relaxed">{description}</p>
        </div>

        {/* Button */}
        <div className="mt-2 flex justify-center">
          <Button asChild className="rounded-[5px] mt-3 px-8 text-[#565656] font-medium">
            <a href={href} aria-label="Learn more">
              Learn more
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
