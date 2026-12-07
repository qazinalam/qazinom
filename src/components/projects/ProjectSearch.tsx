"use client";

import { Search, X } from "lucide-react";

interface ProjectSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function ProjectSearch({ value, onChange }: ProjectSearchProps) {
  return (
    <search className="w-full max-w-xl">
      <form onSubmit={(e) => e.preventDefault()} className="relative">
        <label htmlFor="portfolio-project-search" className="visually-hidden">
          Search projects by title, category, description, or technology
        </label>
        <Search
          className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
          aria-hidden="true"
        />
        <input
          id="portfolio-project-search"
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search projects (e.g., Databricks, Delta Lake, Kafka, DataFusion, PySpark...)"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          className="min-h-12 w-full rounded-xl border border-[rgba(148,163,184,0.18)] bg-[#0D111B] py-3 pr-11 pl-11 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/80 transition-colors focus:border-[#38BDF8]"
        />
        {value ? (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Clear search query"
            className="absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-[#151C2B] hover:text-[#F8FAFC]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
      </form>
    </search>
  );
}
