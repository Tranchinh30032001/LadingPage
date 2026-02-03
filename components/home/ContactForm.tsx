"use client";

import { Button } from "@/components/ui/button";
import { FadeIn, StaggerContainer, motion } from "@/components/ui/motion-wrapper";

export function ContactForm({ translations }: { translations: any }) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted");
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-10 container bg-[#F6F6F6]">
      <div className="max-w-4xl mx-auto">
        <FadeIn>
          <div className="flex flex-col items-center text-center mb-12 gap-4">
            <h2 className="text-[1.75rem] font-bold uppercase text-primary">
              {translations.title}
            </h2>
            <p className="text-sm font-medium text-zinc-500">
              {translations.subtitle}
            </p>
          </div>
        </FadeIn>

        <form onSubmit={handleSubmit} className="space-y-6">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6" delay={0.2}>
            <motion.div variants={itemVariants} className="space-y-2">
              <input
                type="text"
                placeholder={translations.fields.firstName}
                className="w-full rounded-md border border-input bg-white px-3 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                required
              />
            </motion.div>
            <motion.div variants={itemVariants} className="space-y-2">
              <input
                type="text"
                placeholder={translations.fields.lastName}
                className="w-full rounded-md border border-input bg-white px-3 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                required
              />
            </motion.div>
            <motion.div variants={itemVariants} className="space-y-2">
              <input
                type="email"
                placeholder={translations.fields.email}
                className="w-full rounded-md border border-input bg-white px-3 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                required
              />
            </motion.div>
            <motion.div variants={itemVariants} className="space-y-2">
              <input
                type="tel"
                placeholder={translations.fields.phone}
                className="w-full rounded-md border border-input bg-white px-3 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </motion.div>
            <motion.div variants={itemVariants} className="space-y-2">
              <input
                type="text"
                placeholder={translations.fields.company}
                className="w-full rounded-md border border-input bg-white px-3 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </motion.div>
            <motion.div variants={itemVariants} className="space-y-2">
              <input
                type="text"
                placeholder={translations.fields.role}
                className="w-full rounded-md border border-input bg-white px-3 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </motion.div>
          </StaggerContainer>

          <FadeIn delay={0.4}>
            <div className="space-y-2">
              <textarea
                placeholder={translations.fields.message}
                rows={6}
                className="w-full rounded-md border border-input bg-white px-3 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 resize-none"
                required
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.5}>
            <div className="flex justify-center pt-4">
              <Button
                type="submit"
                size="lg"
                className="btn-primary"
              >
                {translations.submit}
              </Button>
            </div>
          </FadeIn>
        </form>
      </div>
    </section>
  );
}
