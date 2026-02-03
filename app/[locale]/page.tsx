import { Hero } from "@/components/home/Hero";
import { Services } from "@/components/home/Services";
import { CoreCapabilities } from "@/components/home/CoreCapabilities";
import { OurClients } from "@/components/home/OurClients";
import { ContactForm } from "@/components/home/ContactForm";
import { getMessages } from 'next-intl/server';
import type { LocaleParams } from '@/lib/types/i18n';

export default async function Home({ params }: LocaleParams) {
  const { locale } = await params;
  const messages = await getMessages({ locale }) as any;

  return (
    <main className="flex min-h-screen flex-col items-center justify-between bg-zinc-50 dark:bg-black">
      <Hero translations={messages.home.hero} />
      <Services translations={messages.home.services} />
      <CoreCapabilities translations={messages.home.coreCapabilities} />
      <OurClients translations={messages.home.ourClients} />
      <ContactForm translations={messages.home.contactForm} />
    </main>
  );
}
