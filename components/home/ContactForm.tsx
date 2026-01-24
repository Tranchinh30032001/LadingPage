"use client";

import { Button } from "@/components/ui/button";
import { FadeIn, StaggerContainer, motion } from "@/components/ui/motion-wrapper";

export function ContactForm() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted");
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-20 bg-[#f4f4f5]">
      <div className="container max-w-4xl">
        <FadeIn>
          <div className="flex flex-col items-center text-center mb-12 gap-4">
            <h2 className="text-3xl font-bold uppercase tracking-wider text-[#1DF659]">
              Let&apos;s Build Something Great Together
            </h2>
            <p className="text-lg text-zinc-600 max-w-2xl">
              Whatever your ambition, we&apos;d love to design and build your next big idea or lend a hand on an existing one.
            </p>
          </div>
        </FadeIn>

        <form onSubmit={handleSubmit} className="space-y-6">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6" delay={0.2}>
            <motion.div variants={itemVariants} className="space-y-2">
              <input
                type="text"
                placeholder="First Name"
                className="w-full rounded-md border border-input bg-white px-3 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                required
              />
            </motion.div>
            <motion.div variants={itemVariants} className="space-y-2">
              <input
                type="text"
                placeholder="Last Name"
                className="w-full rounded-md border border-input bg-white px-3 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                required
              />
            </motion.div>
            <motion.div variants={itemVariants} className="space-y-2">
              <input
                type="email"
                placeholder="Email"
                className="w-full rounded-md border border-input bg-white px-3 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                required
              />
            </motion.div>
            <motion.div variants={itemVariants} className="space-y-2">
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full rounded-md border border-input bg-white px-3 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </motion.div>
            <motion.div variants={itemVariants} className="space-y-2">
              <input
                type="text"
                placeholder="Company"
                className="w-full rounded-md border border-input bg-white px-3 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </motion.div>
            <motion.div variants={itemVariants} className="space-y-2">
              <input
                type="text"
                placeholder="Role"
                className="w-full rounded-md border border-input bg-white px-3 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </motion.div>
          </StaggerContainer>

          <FadeIn delay={0.4}>
            <div className="space-y-2">
              <textarea
                placeholder="Message"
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
                className="bg-zinc-500 hover:bg-zinc-600 text-white min-w-[200px] text-lg py-6"
              >
                Submit
              </Button>
            </div>
          </FadeIn>
        </form>
      </div>
    </section>
  );
}
