import type { Metadata } from "next";
import { getMessages } from 'next-intl/server';
import { HeroCareer } from "@/components/careers/HeroCareer";
import { JobListings } from "@/components/careers/JobListings";
import { GrowWithUs } from "@/components/careers/GrowWithUs";
import { WeAreVaixers } from "@/components/careers/WeAreVaixers";
import { Separator } from "@/components/Separator";
import type { Locale } from "@/i18n-config";

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const messages = await getMessages({ locale }) as any;

  return {
    title: messages.careers?.hero?.title1 || "Careers",
    description: messages.careers?.hero?.description || "Join VAIX and build your future",
  };
}

export default async function CareersPage({ params }: PageProps) {
  const { locale } = await params;
  const messages = await getMessages({ locale }) as any;
  const t = messages.careers || {};

  return (
    <main>
      <HeroCareer
        title1={t.hero?.title1 || "Code Your Future"}
        title2={t.hero?.title2 || "Impact the World"}
        description={t.hero?.description || ""}
        cta={t.hero?.cta || "Apply now"}
      />
      <JobListings
        searchPlaceholder={t.jobListings?.searchPlaceholder || "Search job"}
        noResults={t.jobListings?.noResults || "No jobs found matching your search criteria."}
        locale={locale}
        jobs={t.jobListings?.jobs || []}
      />
      <Separator />
      <GrowWithUs
        title={t.growWithUs?.title || "Grow with us"}
        subtitle={t.growWithUs?.subtitle || ""}
        benefits={t.growWithUs?.benefits || {
          healthcare: { title: "", description: "" },
          enhancement: { title: "", description: "" },
          career: { title: "", description: "" },
          beyond: { title: "", description: "" }
        }}
      />
      <Separator />
      <WeAreVaixers
        translations={t.weAreVaixers || {
          title: "We are",
          titleHighlight: "VAIXERS",
          subtitle: "",
          card: { title1: "", title2: "", description: "" }
        }}
      />
    </main>
  );
}
