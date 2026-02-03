import type { Metadata } from "next";
import { getMessages } from 'next-intl/server';
import ContactPageClient from "@/components/contact/ContactPageClient";
import type { Locale } from "@/i18n-config";

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const messages = await getMessages({ locale }) as any;

  return {
    title: messages.contact?.title || "Contact",
    description: messages.contact?.description || "Get in touch with VAIX",
  };
}

export default async function ContactPage({ params }: PageProps) {
  const { locale } = await params;
  const messages = await getMessages({ locale }) as any;
  const t = messages.contact || {};

  return (
    <ContactPageClient
      translations={{
        title: t.title || "Connect with us now !",
        description: t.description || "",
        form: t.form || {
          title: "",
          checkboxes: { costEstimation: "", visitOffice: "" },
          fields: {
            fullName: "",
            email: "",
            phoneNumber: "",
            role: "",
            company: "",
            location: "",
            message: ""
          },
          attachFile: "",
          submit: "Send"
        }
      }}
    />
  );
}
