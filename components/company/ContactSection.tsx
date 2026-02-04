import * as React from "react"
import { FadeIn, ScaleIn } from "@/components/ui/motion-wrapper"
import { Button } from "../ui/button"

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 py-10 container bg-[#F6F6F6]">
      <FadeIn className="text-center mb-8">
        <h2 className="text-2xl font-bold text- uppercase mb-4">Let&apos;s Build Something Great Together</h2>
        <p className="text-gray-600 text-sm">Whatever your ambition, we&apos;d love to design and build your next big idea or lend a hand on an existing one.</p>
      </FadeIn>

      <FadeIn delay={0.2}>
        <form className="max-w-2xl mx-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="firstName" className="sr-only">First Name</label>
              <input
                type="text"
                id="firstName"
                placeholder="First Name"
                className="w-full px-4 py-3 rounded-lg border border-gray-400 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 bg-transparent text-gray-700 placeholder:text-gray-400 bg-white"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="lastName" className="sr-only">Last Name</label>
              <input
                type="text"
                id="lastName"
                placeholder="Last Name"
                className="w-full px-4 py-3 rounded-lg border border-gray-400 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 bg-transparent text-gray-700 placeholder:text-gray-400 bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="email" className="sr-only">Email</label>
              <input
                type="email"
                id="email"
                placeholder="Email"
                className="w-full px-4 py-3 rounded-lg border border-gray-400 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 bg-transparent text-gray-700 placeholder:text-gray-400 bg-white"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="phone" className="sr-only">Phone Number</label>
              <input
                type="tel"
                id="phone"
                placeholder="Phone Number"
                className="w-full px-4 py-3 rounded-lg border border-gray-400 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 bg-transparent text-gray-700 placeholder:text-gray-400 bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="company" className="sr-only">Company</label>
              <input
                type="text"
                id="company"
                placeholder="Company"
                className="w-full px-4 py-3 rounded-lg border border-gray-400 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 bg-transparent text-gray-700 placeholder:text-gray-400 bg-white"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="role" className="sr-only">Role</label>
              <input
                type="text"
                id="role"
                placeholder="Role"
                className="w-full px-4 py-3 rounded-lg border border-gray-400 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 bg-transparent text-gray-700 placeholder:text-gray-400 bg-white"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="sr-only">Message</label>
            <textarea
              id="message"
              rows={4}
              placeholder="Message"
              className="w-full px-4 py-3 rounded-lg border border-gray-400 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 bg-transparent text-gray-700 placeholder:text-gray-400 resize-none bg-white"
            ></textarea>
          </div>

          {/* <div className="text-center pt-2">
            <button
              type="submit"
              className="px-12 py-3 bg-gray-500 hover:bg-gray-600 text-white font-medium rounded-lg transition-colors cursor-pointer"
            >
              Submit
            </button>
          </div> */}
          <FadeIn delay={0.5}>
            <div className="flex justify-center pt-4">
              <Button
                type="submit"
                size="lg"
                className="btn-primary"
              >
                Submit
              </Button>
            </div>
          </FadeIn>
        </form>
      </FadeIn>
    </section>
  )
}
