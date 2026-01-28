import { GrowWithUs } from "@/components/careers/GrowWithUs";
import { HeroCareer } from "@/components/careers/HeroCareer";
import { JobListings } from "@/components/careers/JobListings";
import { MapSection } from "@/components/careers/MapSection";
import { WeAreVaixers } from "@/components/careers/WeAreVaixers";

export const metadata = {
  title: "Careers | VAIX Vietnam",
  description: "Learn more about VAIX Vietnam, our philosophy, and our team."
};

export default function CareersPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between gap-10 bg-zinc-50 dark:bg-black">
      <HeroCareer />
      <JobListings />
      <GrowWithUs />
      <WeAreVaixers />
      <MapSection />
    </main>
  );
}
