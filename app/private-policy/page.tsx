"use client";

import { ContactForm } from "@/components/private-policy/ContactForm";
import { FadeIn, StaggerContainer, motion } from "@/components/ui/motion-wrapper";

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function PrivatePolicyPage() {
  return (
    <main className="flex min-h-screen flex-col items-center bg-white dark:bg-black">
      {/* Privacy Policy Content */}
      <section className="w-full py-16 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <FadeIn>
            <div className="text-center mb-12">
              <h1 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-2">
                Privacy policy
              </h1>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                (personal information protection policy)
              </p>
            </div>
          </FadeIn>

          <StaggerContainer className="space-y-8" delay={0.1}>
            {/* Introduction */}
            <motion.div variants={itemVariants} className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              <p>
                VAIX VIETNAM (hereinafter referred to as the Company) has established the following personal information protection policy, built a mechanism for personal information protection, and thoroughly recognized the importance of personal information protection and made efforts for all employees. We will promote the protection of personal information by letting you do it.
              </p>
            </motion.div>

            {/* Management of personal information */}
            <motion.div variants={itemVariants}>
              <h2 className="text-base font-bold text-black dark:text-white mb-3">
                Management of personal information
              </h2>
              <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                In order to keep customer&apos;s personal information accurate and up-to-date and prevent unauthorized access, loss, damage, falsification, leakage, etc. of personal information, we maintain a security system, maintain a management system, and educate employees. We will take necessary measures such as thorough implementation, implement safety measures, and strictly manage personal information.
              </p>
            </motion.div>

            {/* Purpose of use of personal information */}
            <motion.div variants={itemVariants}>
              <h2 className="text-base font-bold text-black dark:text-white mb-3">
                Purpose of use of personal information
              </h2>
              <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                Personal information entrusted to us by our customers will be used for sending e-mails and materials as a response to inquiries, business guidance and inquiries from our company.
              </p>
            </motion.div>

            {/* Prohibition of disclosure and provision */}
            <motion.div variants={itemVariants}>
              <h2 className="text-base font-bold text-black dark:text-white mb-3">
                Prohibition of disclosure and provision of personal information to third parties
              </h2>
              <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed mb-3">
                We will properly manage the personal information entrusted to us by our customers, and will not disclose personal information to third parties except in the following cases.
              </p>
              <ul className="list-disc list-inside text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed space-y-1 pl-4">
                <li>With customer consent</li>
                <li>When disclosing to a company outsourced by the Company in order to provide the service desired by the customer</li>
                <li>When it is necessary to disclose in accordance with the law</li>
              </ul>
            </motion.div>

            {/* Security measures for personal information */}
            <motion.div variants={itemVariants}>
              <h2 className="text-base font-bold text-black dark:text-white mb-3">
                Security measures for personal information
              </h2>
              <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                We take all possible security measures to ensure the accuracy and safety of personal information.
              </p>
            </motion.div>

            {/* Inquiry of the person */}
            <motion.div variants={itemVariants}>
              <h2 className="text-base font-bold text-black dark:text-white mb-3">
                Inquiry of the person
              </h2>
              <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                If the customer wishes to inquire, correct, or delete his / her personal information, we will respond after confirming that he / she is the person himself / herself.
              </p>
            </motion.div>

            {/* Compliance and review of laws and norms */}
            <motion.div variants={itemVariants}>
              <h2 className="text-base font-bold text-black dark:text-white mb-3">
                Compliance and review of laws and norms
              </h2>
              <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                We will comply with international laws and regulations applicable to personal information we hold and other norms, review the contents of this policy as appropriate, and strive to improve it.
              </p>
            </motion.div>

            {/* Contact Us */}
            <motion.div variants={itemVariants}>
              <h2 className="text-base font-bold text-black dark:text-white mb-3">
                Contact Us
              </h2>
              <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed mb-3">
                For inquiries regarding our handling of personal information, please contact the following.
              </p>
              <div className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed space-y-1">
                <p>VAIX VIETNAM</p>
                <p>No. 2A, Lane 4, Vong Thi, Tay Ho, Ha Noi, Vietnam</p>
                <p>TEL: +84 333 84 8888</p>
                <p>Mail: contact@vaixgroup.com</p>
              </div>
            </motion.div>
          </StaggerContainer>
        </div>
      </section>

      {/* Border line */}
      <div className="w-full border-t border-zinc-200 dark:border-zinc-800"></div>

      {/* Contact Form Section */}
      <ContactForm />
    </main>
  );
}
