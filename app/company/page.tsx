import { CompanyIntroSection } from "@/components/company/CompanyIntroSection"
import { AboutSection } from "@/components/company/AboutSection"
import { MessageCEOSection } from "@/components/company/MessageCEOSection"
import { CorporateInfoSection } from "@/components/company/CorporateInfoSection"
import { PhilosophySection } from "@/components/company/PhilosophySection"
import { TieUpSection } from "@/components/company/TieUpSection"
import { ManagementBoardSection } from "@/components/company/ManagementBoardSection"
import { ContactSection } from "@/components/company/ContactSection"

export const metadata = {
  title: "Company | VAIX Vietnam",
  description: "Learn more about VAIX Vietnam, our philosophy, and our team.",
}

export default function CompanyPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between gap-20 bg-zinc-50 dark:bg-black">
      <CompanyIntroSection />
      <AboutSection />
      <MessageCEOSection />
      <CorporateInfoSection />
      <PhilosophySection />
      <TieUpSection />
      <ManagementBoardSection />
      <ContactSection />
    </main>
  )
}
