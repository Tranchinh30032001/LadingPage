"use client";

import React from "react";
import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { JobCard } from "./JobCard";
import { Pagination } from "./Pagination";
import { FadeIn, StaggerContainer } from "../ui/motion-wrapper";

interface Job {
  id: string;
  image: string;
  slug: string;
  location: string;
  title: string;
  description: string;
}

const ITEMS_PER_PAGE = 6;

interface JobListingsProps {
  searchPlaceholder: string;
  noResults: string;
  locale: string;
  jobs: Job[];
}

export function JobListings({ searchPlaceholder, noResults, locale, jobs }: JobListingsProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredJobs = useMemo(() => {
    if (!searchQuery.trim()) return jobs;
    const query = searchQuery.toLowerCase();
    return jobs.filter(
      (job) =>
        job.title.toLowerCase().includes(query) ||
        job.location.toLowerCase().includes(query) ||
        job.description.toLowerCase().includes(query)
    );
  }, [searchQuery, jobs]);

  const totalPages = Math.ceil(filteredJobs.length / ITEMS_PER_PAGE);

  const paginatedJobs = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredJobs.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredJobs, currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 800, behavior: "smooth" });
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  return (
    <section className="bg-white py-12 md:py-16">
      <div className="container">
        {/* Search Input */}
        <FadeIn direction="down" delay={0.1}>
          <div className="flex justify-end mb-8">
            <div className="relative w-full max-w-[240px]">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder={searchPlaceholder}
                value={searchQuery}
                onChange={handleSearch}
                className="w-full rounded-[10px] bg-[#E5E5E5] py-3 pl-11 pr-4 text-sm text-gray-700 placeholder:text-gray-500 focus:outline-none"
              />
            </div>
          </div>
        </FadeIn>

        {/* Job Cards Grid */}
        <StaggerContainer
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 justify-items-center"
          staggerChildren={0.1}
        >
          {paginatedJobs.map((job, index) => (
            <FadeIn key={job.id} delay={index * 0.05} direction="up">
              <JobCard
                image={job.image}
                location={job.location}
                title={job.title}
                description={job.description}
                href={`/${locale}/careers/${job.slug}`}
              />
            </FadeIn>
          ))}
        </StaggerContainer>

        {/* No Results */}
        {paginatedJobs.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-gray-500">{noResults}</p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-12">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>
    </section>
  );
}
