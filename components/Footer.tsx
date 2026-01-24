import Link from "next/link";
import { Facebook, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-black text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="flex flex-col space-y-4">
            <Link href="/" className="inline-block">
              <div className="relative w-fit">
                <span className="text-5xl font-bold tracking-tighter text-white">
                  VA<span className="text-[#1DF659]">IX</span>
                </span>
                {/* Decorative dots to match logo style */}
                <div className="absolute -top-1 right-0 flex gap-0.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#1DF659]/80"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#1DF659]"></div>
                </div>
              </div>
            </Link>
          </div>

          {/* Contact Column */}
          <div className="flex flex-col space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-light text-white">Contact</h3>
              <div className="h-0.5 w-full bg-[#1DF659]"></div>
            </div>

            <div className="space-y-4 text-sm md:text-base font-light">
              <div>
                <p className="text-[#1DF659] mb-1">Email</p>
                <a
                  href="mailto:contact@vaixgroup.com"
                  className="hover:text-[#1DF659] transition-colors"
                >
                  contact@vaixgroup.com
                </a>
              </div>

              <div>
                <p className="text-[#1DF659] mb-1">Vietnam</p>
                <a
                  href="tel:+84333846868"
                  className="hover:text-[#1DF659] transition-colors"
                >
                  (+84)333-84-6868
                </a>
              </div>

              <div>
                <p className="text-[#1DF659] mb-1">Japan</p>
                <a
                  href="tel:+819099558079"
                  className="hover:text-[#1DF659] transition-colors"
                >
                  (+81)909-955-8079
                </a>
              </div>
            </div>
          </div>

          {/* Services Column */}
          <div className="flex flex-col space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-light text-white">Our Services</h3>
              <div className="h-0.5 w-full bg-[#1DF659]"></div>
            </div>

            <ul className="space-y-3 text-sm md:text-base font-light">
              {[
                "Offshore Development Center",
                "Web App Development",
                "Mobile App Development",
                "ERP • MES Development",
                "Robotics Development",
                "AI Solutions",
                "VR/AR Development",
                "CAD/ CAM Design",
              ].map((service) => (
                <li key={service}>
                  <Link
                    href="#"
                    className="hover:text-[#1DF659] transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Offices Column */}
          <div className="flex flex-col space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-light text-white">Our Offices</h3>
              <div className="h-0.5 w-full bg-[#1DF659]"></div>
            </div>

            <div className="space-y-6 text-sm md:text-base font-light">
              <div>
                <p className="text-[#1DF659] uppercase mb-2">VAIX VIETNAM</p>
                <p>Phone: (+84)333-84-6868</p>
                <p className="mt-1">
                  Address: No. 2A, Lane 4, Vong Thi, Tay Ho, Ha Noi, Vietnam
                </p>
              </div>

              <div>
                <p className="text-[#1DF659] uppercase mb-2">VAIX JAPAN</p>
                <p>Phone: (+81)909-955-8079</p>
                <p className="mt-1">
                  Address: Ryoka Building, 11th Floor, 4-6-2 Muromachi, Nihonbashi, Chuo-ku, Tokyo, Japan
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-sm font-light text-gray-400">
          <p className="order-2 md:order-1 mt-4 md:mt-0">
            Copyright 2026 VaixGroup | All right reserved.
          </p>

          <div className="flex items-center gap-4 order-1 md:order-2">
            <span className="text-[#1DF659]">Connect us</span>
            <div className="flex gap-4">
              <Link
                href="#"
                className="bg-[#3b5998] p-1.5 rounded-sm hover:opacity-80 transition-opacity"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4 text-white" fill="white" />
              </Link>
              <Link
                href="#"
                className="bg-[#0077b5] p-1.5 rounded-sm hover:opacity-80 transition-opacity"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4 text-white" fill="white" />
              </Link>
              <Link
                href="#"
                className="bg-[#1DA1F2] p-1.5 rounded-sm hover:opacity-80 transition-opacity"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4 text-white" fill="white" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
