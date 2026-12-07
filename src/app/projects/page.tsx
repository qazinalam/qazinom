import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { getFeaturedVerifiedProjects, PROJECTS } from "@/data/projects";
import { PROFILE } from "@/data/profile";
import { Container } from "@/components/layout/Container";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectDirectoryClient } from "@/components/projects/ProjectDirectoryClient";

export const metadata: Metadata = {
  title: "Projects & Technical Case Studies",
  description: `Explore ${PROJECTS.length} data engineering, data platform, streaming CDC, query engine, observability, and AI/ML case studies by ${PROFILE.name}.`,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: `Projects & Technical Case Studies | ${PROFILE.name}`,
    description: `Explore ${PROJECTS.length} data engineering, data platform, streaming CDC, query engine, observability, and AI/ML case studies by ${PROFILE.name}.`,
    url: `${PROFILE.siteUrl.replace(/\/$/, "")}/projects`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Projects & Technical Case Studies | ${PROFILE.name}`,
    description: `Explore ${PROJECTS.length} engineering projects and technical deep dives by ${PROFILE.name}.`,
  },
};

export default function ProjectsPage() {
  const featuredVerified = getFeaturedVerifiedProjects();

  return (
    <div className="bg-[#080B12] py-14 sm:py-20">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-6">
          <Link
            href="/"
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[rgba(148,163,184,0.18)] bg-[#111827] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/50 hover:text-[#38BDF8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </nav>

        <header className="max-w-3xl border-b border-[rgba(148,163,184,0.15)] pb-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#38BDF8]">
            PHASE 2 // TECHNICAL CASE STUDIES ({PROJECTS.length} ENTRIES)
          </p>
          <h1
            id="projects-directory-heading"
            tabIndex={-1}
            className="mt-3 text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl"
          >
            Engineering Projects &amp; Deep Dives
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            In-depth problem statements, architecture diagrams, data flows, and
            implementation details across verified Data Engineering, Data
            Platform, Streaming, Observability, and AI systems.
          </p>
        </header>

        {/* Featured Section: Resume-Backed Highlights */}
        <section
          aria-labelledby="featured-verified-heading"
          className="mt-12 border-b border-[rgba(148,163,184,0.15)] pb-14"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#22C55E]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Verified Resume Highlights</span>
              </p>
              <h2
                id="featured-verified-heading"
                className="mt-1.5 text-2xl font-bold text-[#F8FAFC]"
              >
                Featured Projects
              </h2>
            </div>
            <span className="font-mono text-xs text-[#94A3B8]">
              Core production &amp; applied ML highlights
            </span>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {featuredVerified.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </div>
        </section>

        {/* Complete Searchable & Filterable Directory */}
        <section aria-labelledby="all-projects-heading" className="mt-12">
          <h2
            id="all-projects-heading"
            className="mb-6 text-2xl font-bold text-[#F8FAFC]"
          >
            All Projects ({PROJECTS.length})
          </h2>
          <ProjectDirectoryClient projects={PROJECTS} />
        </section>
      </Container>
    </div>
  );
}
