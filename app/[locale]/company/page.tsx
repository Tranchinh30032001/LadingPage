import type { Metadata } from "next";
import { getMessages } from 'next-intl/server';
import { CompanyIntroSection } from "@/components/company/CompanyIntroSection";
import { AboutSection } from "@/components/company/AboutSection";
import { MessageCEOSection } from "@/components/company/MessageCEOSection";
import { CorporateInfoSection } from "@/components/company/CorporateInfoSection";
import { PhilosophySection } from "@/components/company/PhilosophySection";
import { TieUpSection } from "@/components/company/TieUpSection";
import { ManagementBoardSection } from "@/components/company/ManagementBoardSection";
import { ContactSection } from "@/components/company/ContactSection";
import { Separator } from "@/components/Separator";
import type { Locale } from "@/i18n-config";

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const messages = await getMessages({ locale }) as any;

  return {
    title: messages.company?.intro?.title || "About Us",
    description: messages.company?.about?.paragraph1 || "Learn more about VAIX Vietnam",
  };
}

export default async function CompanyPage({ params }: PageProps) {
  const { locale } = await params;
  const messages = await getMessages({ locale }) as any;
  const t = messages.company || {};

  return (
    <main className="space-y-12 pb-16">
      <CompanyIntroSection title={t.intro?.title || "About Us"} />
      <AboutSection
        title={t.about?.title || ""}
        paragraph1={t.about?.paragraph1 || ""}
        paragraph2={t.about?.paragraph2 || ""}
      />
      <Separator />
      <MessageCEOSection
        title={t.message?.title || ""}
        subtitle={t.message?.subtitle || ""}
        paragraph1={t.message?.paragraph1 || ""}
        paragraph2={t.message?.paragraph2 || ""}
        paragraph3={t.message?.paragraph3 || ""}
        date={t.message?.date || ""}
        ceoName={t.message?.ceoName || ""}
        ceoTitle={t.message?.ceoTitle || ""}
      />
      <Separator />
      <CorporateInfoSection translations={t.corporateInfo || {}} />
      <Separator />
      <PhilosophySection translations={t.philosophy || {}} />
      <Separator />
      <TieUpSection translations={t.tieUp || {}} />
      <Separator />
      <ManagementBoardSection />
      <Separator />
      <ContactSection />
    </main>
  );
}
