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
  location: string;
  title: string;
  description: string;
  href: string;
}

export const JOBS_DATA: Job[] = [
  {
    id: "1",
    image: "/images/careers/card-careers1.png",
    location: "Tokyo",
    title: "Account Manager, N2+",
    description:
      "Responsible for selling and take care of the current clients. Coordinator between service team into the account ...",
    href: "/careers/account-manager"
  },
  {
    id: "2",
    image: "/images/careers/card-careers1.png",
    location: "Hanoi",
    title: "C/C ++ Developer, N3+",
    description:
      "Perform C/C++ programming on Windows operating systems. Develop, modify, and deploy software adhering to high-quality coding standards ...",
    href: "/careers/cpp-developer"
  },
  {
    id: "3",
    image: "/images/careers/card-careers1.png",
    location: "Hanoi",
    title: "Project Manager - N2+",
    description:
      "Coordinate internal resources and third parties/vendors for the flawless execution of projects. Ensure that all ...",
    href: "/careers/project-manager"
  },
  {
    id: "4",
    image: "/images/careers/card-careers1.png",
    location: "Hanoi",
    title: "PHP Laravel Lead",
    description:
      "Develop new features, controls for apps that serve thousands of global users. Build new software tools and for advanced user experience ...",
    href: "/careers/php-laravel-lead"
  },
  {
    id: "5",
    image: "/images/careers/card-careers1.png",
    location: "Hanoi",
    title: "Comtor, N2+",
    description:
      "Participate in projects for domestic and international clients to communicate business, insurance systems, used management ...",
    href: "/careers/comtor"
  },
  {
    id: "6",
    image: "/images/careers/card-careers1.png",
    location: "Hanoi",
    title: "Test Lead",
    description:
      "Read and understand the requirements of an IT project. Analyze/gather requirements. Create TEST test, user documents ...",
    href: "/careers/test-lead"
  },
  {
    id: "7",
    image: "/images/careers/card-careers1.png",
    location: "Hanoi",
    title: "React Native Developer",
    description:
      "Design and build applications for mobile apps. Collaborate with cross-functional product development teams to define features and ...",
    href: "/careers/react-native-developer"
  },
  {
    id: "8",
    image: "/images/careers/card-careers1.png",
    location: "Hanoi",
    title: "Python Developer",
    description:
      "Participate in website development and backend design from Scratch or based on requirements from Japanese clients. Collaborate and manage work ...",
    href: "/careers/python-developer"
  },
  {
    id: "9",
    image: "/images/careers/card-careers1.png",
    location: "Hanoi",
    title: "CAD Engineer, N2+",
    description:
      "Design mechanical structures, parts, and sub-assemblies in accordance with specifications in 2D or 3D, using AutoCAD 2D, Inventor, or CAD software ...",
    href: "/careers/cad-engineer"
  },
  {
    id: "10",
    image: "/images/careers/card-careers1.png",
    location: "Hanoi",
    title: "C C++ Fresher",
    description:
      "C/C++ Programming on Windows Operating System. Develop, modify, and deploy software adhering to high quality ...",
    href: "/careers/cpp-fresher"
  },
  {
    id: "11",
    image: "/images/careers/card-careers1.png",
    location: "Hanoi",
    title: "Flutter Developer",
    description:
      "Designing, developing, testing, maintaining, and deploying software in the Flutter framework that leverages user interface ...",
    href: "/careers/flutter-developer"
  },
  {
    id: "12",
    image: "/images/careers/card-careers1.png",
    location: "Hanoi",
    title: "JavaScript Developer",
    description:
      "Develop performant backend according to BA requirements. Design and develop a integrated audience layout on vietnamese ...",
    href: "/careers/javascript-developer"
  },
  {
    id: "13",
    image: "/images/careers/card-careers1.png",
    location: "Hanoi",
    title: "JavaScript Developer",
    description:
      "Develop performant backend according to BA requirements. Design and develop a integrated audience layout on vietnamese ...",
    href: "/careers/javascript-developer"
  },
  {
    id: "14",
    image: "/images/careers/card-careers1.png",
    location: "Hanoi",
    title: "JavaScript Developer",
    description:
      "Develop performant backend according to BA requirements. Design and develop a integrated audience layout on vietnamese ...",
    href: "/careers/javascript-developer"
  },
  {
    id: "15",
    image: "/images/careers/card-careers1.png",
    location: "Hanoi",
    title: "JavaScript Developer",
    description:
      "Develop performant backend according to BA requirements. Design and develop a integrated audience layout on vietnamese ...",
    href: "/careers/javascript-developer"
  },
  {
    id: "16",
    image: "/images/careers/card-careers1.png",
    location: "Hanoi",
    title: "JavaScript Developer",
    description:
      "Develop performant backend according to BA requirements. Design and develop a integrated audience layout on vietnamese ...",
    href: "/careers/javascript-developer"
  },
  {
    id: "17",
    image: "/images/careers/card-careers1.png",
    location: "Hanoi",
    title: "JavaScript Developer",
    description:
      "Develop performant backend according to BA requirements. Design and develop a integrated audience layout on vietnamese ...",
    href: "/careers/javascript-developer"
  },
  {
    id: "18",
    image: "/images/careers/card-careers1.png",
    location: "Hanoi",
    title: "JavaScript Developer",
    description:
      "Develop performant backend according to BA requirements. Design and develop a integrated audience layout on vietnamese ...",
    href: "/careers/javascript-developer"
  },
  {
    id: "19",
    image: "/images/careers/card-careers1.png",
    location: "Hanoi",
    title: "JavaScript Developer",
    description:
      "Develop performant backend according to BA requirements. Design and develop a integrated audience layout on vietnamese ...",
    href: "/careers/javascript-developer"
  },
  {
    id: "20",
    image: "/images/careers/card-careers1.png",
    location: "Hanoi",
    title: "JavaScript Developer",
    description:
      "Develop performant backend according to BA requirements. Design and develop a integrated audience layout on vietnamese ...",
    href: "/careers/javascript-developer"
  },
  {
    id: "21",
    image: "/images/careers/card-careers1.png",
    location: "Hanoi",
    title: "JavaScript Developer",
    description:
      "Develop performant backend according to BA requirements. Design and develop a integrated audience layout on vietnamese ...",
    href: "/careers/javascript-developer"
  },
  {
    id: "22",
    image: "/images/careers/card-careers1.png",
    location: "Hanoi",
    title: "JavaScript Developer",
    description:
      "Develop performant backend according to BA requirements. Design and develop a integrated audience layout on vietnamese ...",
    href: "/careers/javascript-developer"
  }
];

const ITEMS_PER_PAGE = 6;

export function JobListings() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedJobId, setSelectedJobId] = useState<string | null>("2");

  const filteredJobs = useMemo(() => {
    if (!searchQuery.trim()) return JOBS_DATA;
    const query = searchQuery.toLowerCase();
    return JOBS_DATA.filter(
      (job) =>
        job.title.toLowerCase().includes(query) ||
        job.location.toLowerCase().includes(query) ||
        job.description.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const totalPages = Math.ceil(filteredJobs.length / ITEMS_PER_PAGE);

  const paginatedJobs = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredJobs.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredJobs, currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 700, behavior: "smooth" });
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
                placeholder="Search job"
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
              <div
                onClick={() => setSelectedJobId(job.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    setSelectedJobId(job.id);
                  }
                }}
                className="cursor-pointer"
              >
                <JobCard
                  image={job.image}
                  location={job.location}
                  title={job.title}
                  description={job.description}
                  href={job.href}
                  isSelected={selectedJobId === job.id}
                />
              </div>
            </FadeIn>
          ))}
        </StaggerContainer>

        {/* No Results */}
        {paginatedJobs.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-gray-500">No jobs found matching your search criteria.</p>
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
