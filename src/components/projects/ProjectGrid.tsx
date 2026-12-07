"use client";

import type { Project } from "@/types/project";
import { ProjectCard } from "@/components/projects/ProjectCard";

interface ProjectGridProps {
  projects: Project[];
  onResetFilters: () => void;
}

export function ProjectGrid({ projects, onResetFilters }: ProjectGridProps) {
  if (projects.length === 0) {
    return (
      <div className="rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-10 text-center">
        <p className="text-base font-semibold text-[#F8FAFC]">
          No projects match the current filters.
        </p>
        <p className="mt-1.5 text-sm text-[#94A3B8]">
          Clear your search query or switch back to All Projects to view all
          entries.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-5 inline-flex min-h-10 items-center rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-4 py-2 text-xs font-semibold text-[#38BDF8] hover:bg-[#38BDF8]/20"
        >
          Reset Filters
        </button>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, idx) => (
        <ProjectCard key={project.id} project={project} index={idx} />
      ))}
    </div>
  );
}
