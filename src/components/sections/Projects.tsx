"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import type { ProjectCategory, ProjectSource } from "@/types/project";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectSearch } from "@/components/projects/ProjectSearch";
import { ProjectFilters } from "@/components/projects/ProjectFilters";
import { ProjectGrid } from "@/components/projects/ProjectGrid";

export function Projects() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "All Projects" | ProjectCategory
  >("All Projects");
  const [selectedSource, setSelectedSource] = useState<
    "All Sources" | ProjectSource
  >("All Sources");

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return PROJECTS.filter((project) => {
      const categoryMatch =
        selectedCategory === "All Projects" ||
        project.category === selectedCategory ||
        Boolean(project.additionalCategories?.includes(selectedCategory));

      if (!categoryMatch) return false;

      const sourceMatch =
        selectedSource === "All Sources" || project.source === selectedSource;

      if (!sourceMatch) return false;
      if (!query) return true;

      const haystack = [
        project.title,
        project.category,
        ...(project.additionalCategories ?? []),
        project.shortDescription,
        project.overview,
        project.projectType,
        ...project.technologies,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [searchQuery, selectedCategory, selectedSource]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All Projects");
    setSelectedSource("All Sources");
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="offscreen-section border-b border-[rgba(148,163,184,0.15)] bg-[#0D111B] py-20 sm:py-24"
    >
      <Container>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="projects-heading"
            eyebrow="04 // PROJECT PORTFOLIO"
            title="Engineering Case Studies & Project Directory"
            description="Explore dedicated deep dives across verified data engineering platforms, streaming CDC systems, observability pipelines, and applied AI architectures."
          />

          <Link
            href="/projects"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-4 py-2.5 text-sm font-semibold text-[#38BDF8] transition-colors hover:bg-[#38BDF8]/20"
          >
            <span>Open Projects Page</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 space-y-6">
          <ProjectSearch value={searchQuery} onChange={setSearchQuery} />

          <ProjectFilters
            projects={PROJECTS}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            selectedSource={selectedSource}
            onSelectSource={setSelectedSource}
          />

          <p aria-live="polite" className="font-mono text-xs text-[#94A3B8]">
            Showing {filteredProjects.length} of {PROJECTS.length} projects
            {selectedCategory !== "All Projects" ? ` in ${selectedCategory}` : ""}
            {selectedSource !== "All Sources" ? ` (${selectedSource})` : ""}
            {searchQuery.trim() ? ` matching "${searchQuery.trim()}"` : ""}.
          </p>

          <ProjectGrid
            projects={filteredProjects}
            onResetFilters={resetFilters}
          />
        </div>
      </Container>
    </section>
  );
}
