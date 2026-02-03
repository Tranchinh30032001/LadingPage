import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function CTABannerService() {
  return (
    <section className="w-full bg-primary mb-1">
        <div className="container flex flex-col items-start justify-between gap-6 py-6 md:flex-row md:items-center">
          {/* Left content */}
          <p className="max-w-xl text-base font-medium text-black md:text-lg">
            Have an idea or request for price estimation?
            <br />
            Discuss with us now!
          </p>

          {/* Right action */}
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 text-base font-semibold text-black transition-colors"
          >
            Let&apos;s talk
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
        </div>
      </section>
  );
}