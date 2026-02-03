"use client";

import { ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const getVisiblePages = () => {
    const pages: (number | "ellipsis")[] = [];

    // Always show first page
    pages.push(1);

    if (totalPages <= 3) {
      // Show all pages if total is 3 or less
      for (let i = 2; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Add ellipsis and last page for larger page counts
      if (currentPage > 2) {
        pages.push("ellipsis");
      } else if (currentPage === 1) {
        pages.push(2);
        pages.push("ellipsis");
      }

      // Show current page if not first or last
      if (currentPage > 1 && currentPage < totalPages) {
        if (!pages.includes(currentPage)) {
          pages.push(currentPage);
        }
        if (currentPage < totalPages - 1) {
          pages.push("ellipsis");
        }
      }

      // Always show last page
      if (!pages.includes(totalPages)) {
        pages.push(totalPages);
      }
    }

    // Remove duplicate ellipsis
    return pages.filter(
      (page, index, arr) => !(page === "ellipsis" && arr[index - 1] === "ellipsis")
    );
  };

  const visiblePages = getVisiblePages();

  return (
    <nav className="flex items-center justify-center gap-3" aria-label="Pagination">
      {visiblePages.map((page, index) =>
        page === "ellipsis" ? (
          <span
            key={`ellipsis-${index}`}
            className="flex w-10 h-10 items-center justify-center text-[#9CA3AF] text-xl font-medium select-none"
          >
            ...
          </span>
        ) : (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            className={`flex w-10 h-10 items-center justify-center rounded-full text-xl font-medium transition-colors
          ${currentPage === page ? "bg-primary text-white" : "text-[#9CA3AF] hover:text-primary"}
        `}
            aria-current={currentPage === page ? "page" : undefined}
          >
            {page}
          </button>
        )
      )}

      {currentPage < totalPages && (
        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          className="flex w-10 h-10 items-center justify-center text-[#9CA3AF] hover:text-primary transition-colors"
          aria-label="Next page"
        >
          <ChevronRight className="w-6 h-6" strokeWidth={2.5} />
        </button>
      )}
    </nav>
  );
}
