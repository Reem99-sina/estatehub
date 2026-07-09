"use client";

import Button from "../ui/button";

type PaginationProps = {
  page?: number;
  pages?: number;
  onPageChange: (page: number) => void;
};

export function Pagination({ page, pages, onPageChange }: PaginationProps) {
  if (page == undefined || pages == undefined || pages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-2 mt-8 text-white">
      <Button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="px-3 py-2 rounded bg-black border disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Previous
      </Button>

      {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
        <Button
          key={p}
          onClick={() => onPageChange(p)}
          className={`w-10 h-10 rounded border transition ${
            p === page
              ? "bg-black text-white dark:bg-white dark:text-text-primary"
              : "hover:bg-gray-100 dark:hover:bg-gray-800"
          }`}
        >
          {p}
        </Button>
      ))}

      <Button
        onClick={() => onPageChange(page + 1)}
        disabled={page === pages}
        className="px-3 py-2 rounded border disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Next
      </Button>
    </div>
  );
}
