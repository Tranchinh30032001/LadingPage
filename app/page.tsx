import { Hero } from "@/components/home/Hero";
import { Services } from "@/components/home/Services";
import { CoreCapabilities } from "@/components/home/CoreCapabilities";
import { OurClients } from "@/components/home/OurClients";
import { ContactForm } from "@/components/home/ContactForm";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between bg-zinc-50 dark:bg-black">
      <Hero />
      <Services />
      <CoreCapabilities />
      <OurClients />
      <ContactForm />
    </main>
  );
}
