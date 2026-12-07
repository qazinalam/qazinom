"use client";

import { useMemo, useState } from "react";
import type { Project, ProjectCategory, ProjectSource } from "@/types/project";
import { ProjectSearch } from "@/components/projects/ProjectSearch";
import { ProjectFilters } from "@/components/projects/ProjectFilters";
import { ProjectGrid } from "@/components/projects/ProjectGrid";

interface ProjectDirectoryClientProps {
  projects: Project[];
}

export function ProjectDirectoryClient({
  projects,
}: ProjectDirectoryClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "All Projects" | ProjectCategory
  >("All Projects");
  const [selectedSource, setSelectedSource] = useState<
    "All Sources" | ProjectSource
  >("All Sources");

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return projects.filter((project) => {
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
  }, [projects, searchQuery, selectedCategory, selectedSource]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All Projects");
    setSelectedSource("All Sources");
  };

  return (
    <div className="space-y-6">
      <ProjectSearch value={searchQuery} onChange={setSearchQuery} />

      <ProjectFilters
        projects={projects}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        selectedSource={selectedSource}
        onSelectSource={setSelectedSource}
      />

      <p aria-live="polite" className="font-mono text-xs text-[#94A3B8]">
        Showing {filteredProjects.length} of {projects.length} projects
        {selectedCategory !== "All Projects" ? ` in ${selectedCategory}` : ""}
        {selectedSource !== "All Sources" ? ` (${selectedSource})` : ""}
        {searchQuery.trim() ? ` matching "${searchQuery.trim()}"` : ""}.
      </p>

      <ProjectGrid
        projects={filteredProjects}
        onResetFilters={resetFilters}
      />
    </div>
  );
}
