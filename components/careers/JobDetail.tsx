"use client";

import Link from "next/link";
import { MapPin, Mail, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/motion-wrapper";

interface JobDetailProps {
  title: string;
  jobDescription: string[];
  requirements: string[];
  benefits: string[];
  location: string;
  email: string;
  salary: string;
  applyLink?: string;
}

export function JobDetail({
  title,
  jobDescription,
  requirements,
  benefits,
  location,
  email,
  salary,
  applyLink = "#"
}: JobDetailProps) {
  return (
    <section className="bg-white py-12 md:py-16">
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left Column: Main Content */}
          <FadeIn direction="up" delay={0.1} className="flex-1">
            <div className="space-y-8">
              {/* Job Title */}
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary">{title}</h1>

              {/* Job Description */}
              <div>
                <h2 className="text-sm font-bold text-[#4A4A4A] uppercase mb-4">Job Description</h2>
                <ul className="space-y-2">
                  {jobDescription.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-2 text-sm text-[#4A4A4A] leading-relaxed"
                    >
                      <span className="text-[#4A4A4A]">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Requirement */}
              <div>
                <h2 className="text-sm font-bold text-[#4A4A4A] uppercase mb-4">Requirement</h2>
                <ul className="space-y-2">
                  {requirements.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-sm text-[#4A4A4A] leading-relaxed"
                    >
                      <span className="text-[#4A4A4A]">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Benefits */}
              <div>
                <h2 className="text-sm font-bold text-[#4A4A4A] uppercase mb-4">Benefits</h2>
                <ul className="space-y-2">
                  {benefits.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-sm text-[#4A4A4A] leading-relaxed"
                    >
                      <span className="text-[#4A4A4A]">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>

          {/* Right Column: Information Sidebar */}
          <FadeIn direction="left" delay={0.2} className="w-full lg:w-[320px] lg:flex-shrink-0">
            <div className="bg-[#F5F5F5] rounded-lg p-6 lg:sticky lg:top-8">
              <h2 className="text-xl font-bold text-[#4A4A4A] mb-6">INFORMATION</h2>

              <div className="space-y-5">
                {/* Location */}
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#FF6B6B] mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-[#4A4A4A] leading-relaxed">{location}</p>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#4A4A4A] mt-0.5 flex-shrink-0" />
                  <Link href={`mailto:${email}`} className="text-sm text-primary hover:underline">
                    {email}
                  </Link>
                </div>

                {/* Salary */}
                <div className="flex items-start gap-3">
                  <DollarSign className="w-5 h-5 text-[#4A4A4A] mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-[#4A4A4A]">{salary}</p>
                </div>
              </div>

              {/* Apply Button */}
              <div className="mt-8">
                <Button
                  asChild
                  className="rounded-full bg-primary hover:bg-primary/90 text-[#565656] font-medium px-8"
                >
                  <Link href={applyLink}>Apply now</Link>
                </Button>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
