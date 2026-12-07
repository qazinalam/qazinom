"use client";

import { Filter } from "lucide-react";
import { PROJECT_FILTER_CATEGORIES } from "@/lib/constants";
import type { Project, ProjectCategory, ProjectSource } from "@/types/project";

interface ProjectFiltersProps {
  projects: Project[];
  selectedCategory: "All Projects" | ProjectCategory;
  onSelectCategory: (category: "All Projects" | ProjectCategory) => void;
  selectedSource: "All Sources" | ProjectSource;
  onSelectSource: (source: "All Sources" | ProjectSource) => void;
}

function matchesCategory(
  project: Project,
  category: "All Projects" | ProjectCategory
): boolean {
  if (category === "All Projects") return true;
  return (
    project.category === category ||
    Boolean(project.additionalCategories?.includes(category))
  );
}

export function ProjectFilters({
  projects,
  selectedCategory,
  onSelectCategory,
  selectedSource,
  onSelectSource,
}: ProjectFiltersProps) {
  return (
    <div className="space-y-4">
      <div
        role="group"
        aria-label="Filter projects by engineering category"
        className="flex flex-wrap items-center gap-2"
      >
        <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-xs text-[#94A3B8]">
          <Filter className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
          <span>Category:</span>
        </span>

        {PROJECT_FILTER_CATEGORIES.map((category) => {
          const count = projects.filter((p) => matchesCategory(p, category)).length;
          const active = selectedCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              aria-pressed={active}
              className={`min-h-10 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? "border-[#38BDF8] bg-[#38BDF8]/15 text-[#38BDF8]"
                  : "border-[rgba(148,163,184,0.18)] bg-[#111827] text-[#94A3B8] hover:border-[rgba(148,163,184,0.35)] hover:text-[#F8FAFC]"
              }`}
            >
              {category} ({count})
            </button>
          );
        })}
      </div>

      <div
        role="group"
        aria-label="Filter projects by source track"
        className="flex flex-wrap items-center gap-2"
      >
        <span className="mr-1 font-mono text-xs text-[#94A3B8]">
          Source:
        </span>
        {(["All Sources", "Resume", "Previous Project History"] as const).map(
          (sourceOption) => {
            const active = selectedSource === sourceOption;
            const count =
              sourceOption === "All Sources"
                ? projects.length
                : projects.filter((p) => p.source === sourceOption).length;

            return (
              <button
                key={sourceOption}
                type="button"
                onClick={() => onSelectSource(sourceOption)}
                aria-pressed={active}
                className={`min-h-9 rounded-lg border px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "border-[#8B5CF6] bg-[#8B5CF6]/15 text-violet-200"
                    : "border-[rgba(148,163,184,0.15)] bg-[#0D111B] text-[#94A3B8] hover:text-[#F8FAFC]"
                }`}
              >
                {sourceOption === "Resume"
                  ? `Resume Highlights (${count})`
                  : sourceOption === "Previous Project History"
                    ? `Previous Engineering Work (${count})`
                    : `All (${count})`}
              </button>
            );
          }
        )}
      </div>
    </div>
  );
}
