import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Lightbulb,
  Target,
  Wrench,
} from "lucide-react";
import type { Project } from "@/types/project";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { TechnologyTag } from "@/components/ui/TechnologyTag";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { ProjectArchitecture } from "@/components/projects/ProjectArchitecture";
import { InteractivePipelineVisualizer } from "@/components/projects/InteractivePipelineVisualizer";
import { ProjectCard } from "@/components/projects/ProjectCard";

interface ProjectDetailProps {
  project: Project;
  relatedProjects: Project[];
}

export function ProjectDetail({
  project,
  relatedProjects,
}: ProjectDetailProps) {
  return (
    <article className="bg-[#080B12] py-14 sm:py-20">
      <Container className="max-w-5xl">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]"
        >
          <Link
            href="/"
            className="hover:text-[#38BDF8]"
          >
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href="/projects"
            className="hover:text-[#38BDF8]"
          >
            Projects
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-[#F8FAFC]">{project.title}</span>
        </nav>

        <div className="mb-6">
          <Link
            href="/projects"
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[rgba(148,163,184,0.18)] bg-[#111827] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/50 hover:text-[#38BDF8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Projects</span>
          </Link>
        </div>

        {/* Header & Overview */}
        <header className="border-b border-[rgba(148,163,184,0.15)] pb-10">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="success">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {project.source === "Resume"
                  ? "Verified · Resume-Backed"
                  : "Verified Project"}
              </span>
            </Badge>
            <Badge variant="accent">{project.category}</Badge>
            {project.additionalCategories?.map((cat) => (
              <Badge key={cat} variant="subtle">
                {cat}
              </Badge>
            ))}
          </div>

          <h1
            id="case-study-title"
            tabIndex={-1}
            className="mt-5 text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl"
          >
            {project.title}
          </h1>

          <p className="mt-2 font-mono text-xs text-[#94A3B8] sm:text-sm">
            {project.projectType} · Source: {project.source}
          </p>

          <p className="mt-4 text-base leading-relaxed text-[#F8FAFC]/90 sm:text-lg">
            {project.overview}
          </p>

          {/* Verified GitHub & Demo Links */}
          {project.githubUrl || project.demoUrl ? (
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-[#080B12] transition-colors hover:bg-sky-300"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>View Repository on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}

              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[rgba(148,163,184,0.25)] bg-[#111827] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/50"
                >
                  <ExternalLink className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              ) : null}
            </div>
          ) : null}
        </header>

        <div className="mt-10 space-y-10">
          {/* Problem Statement & Objectives */}
          {project.problem || (project.objectives && project.objectives.length > 0) ? (
            <section
              aria-label="Problem Statement and Objectives"
              className="grid gap-6 md:grid-cols-2"
            >
              {project.problem ? (
                <div className="rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-6">
                  <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-rose-300">
                    Problem Statement
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#F8FAFC]/90 sm:text-base">
                    {project.problem}
                  </p>
                </div>
              ) : null}

              {project.objectives && project.objectives.length > 0 ? (
                <div className="rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-6">
                  <h2 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
                    <Target className="h-4 w-4" aria-hidden="true" />
                    <span>Engineering Objectives</span>
                  </h2>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#94A3B8]">
                    {project.objectives.map((objective) => (
                      <li key={objective} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]"
                        />
                        <span>{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </section>
          ) : null}

          {/* System Architecture & Data Flow (Mermaid) */}
          {project.architecture ? (
            <section aria-labelledby="arch-heading" className="space-y-6">
              <h2 id="arch-heading" className="visually-hidden">
                System Architecture and Data Flow
              </h2>
              <ProjectArchitecture architecture={project.architecture} />
              {project.interactivePipeline ? (
                <InteractivePipelineVisualizer
                  pipeline={project.interactivePipeline}
                />
              ) : null}
            </section>
          ) : project.interactivePipeline ? (
            <section aria-labelledby="interactive-pipeline-heading">
              <h2 id="interactive-pipeline-heading" className="visually-hidden">
                Interactive Pipeline Visualization
              </h2>
              <InteractivePipelineVisualizer
                pipeline={project.interactivePipeline}
              />
            </section>
          ) : null}

          {/* Technology Stack */}
          {project.technologies.length > 0 ? (
            <section
              aria-labelledby="tech-stack-heading"
              className="rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-6"
            >
              <h2
                id="tech-stack-heading"
                className="flex items-center gap-2 text-lg font-bold text-[#F8FAFC]"
              >
                <Layers className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />
                <span>Technology Stack</span>
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <TechnologyTag key={tech} label={tech} />
                ))}
              </div>
            </section>
          ) : null}

          {/* Core Features & Implementation Breakdown */}
          {project.features.length > 0 ||
          (project.implementation && project.implementation.length > 0) ? (
            <section
              aria-labelledby="implementation-heading"
              className="space-y-6"
            >
              <h2
                id="implementation-heading"
                className="flex items-center gap-2 text-2xl font-bold text-[#F8FAFC]"
              >
                <Wrench className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />
                <span>Implementation Breakdown &amp; Capabilities</span>
              </h2>

              {project.features.length > 0 ? (
                <div className="rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-6">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#22C55E]">
                    Documented Capabilities
                  </h3>
                  <ul className="mt-3 grid gap-2.5 text-sm text-[#94A3B8] sm:grid-cols-2 sm:gap-x-8">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22C55E]"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {project.implementation && project.implementation.length > 0 ? (
                <div className="grid gap-5">
                  {project.implementation.map((step) => (
                    <div
                      key={step.title}
                      className="rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-6"
                    >
                      <h3 className="text-base font-bold text-[#F8FAFC]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                        {step.details}
                      </p>
                      {step.codeSnippet ? (
                        <div className="mt-4">
                          <p className="mb-1.5 font-mono text-[11px] text-[#94A3B8]">
                            {step.codeSnippet.label}
                          </p>
                          <pre className="overflow-x-auto rounded-xl border border-[rgba(148,163,184,0.15)] bg-[#080B12] p-4 font-mono text-xs leading-relaxed text-sky-200">
                            <code>{step.codeSnippet.code}</code>
                          </pre>
                        </div>
                      ) : null}
                    </div>
                  ))}
                </div>
              ) : null}
            </section>
          ) : null}

          {/* Challenges vs Solutions Comparison */}
          {(project.challenges && project.challenges.length > 0) ||
          (project.solutions && project.solutions.length > 0) ? (
            <section
              aria-label="Engineering Challenges and Solutions"
              className="grid gap-6 md:grid-cols-2"
            >
              {project.challenges && project.challenges.length > 0 ? (
                <div className="rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-6">
                  <h2 className="flex items-center gap-2 text-lg font-bold text-[#F8FAFC]">
                    <AlertTriangle
                      className="h-5 w-5 text-amber-300"
                      aria-hidden="true"
                    />
                    <span>Engineering Challenges</span>
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#94A3B8]">
                    {project.challenges.map((challenge) => (
                      <li key={challenge} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300"
                        />
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {project.solutions && project.solutions.length > 0 ? (
                <div className="rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-6">
                  <h2 className="flex items-center gap-2 text-lg font-bold text-[#F8FAFC]">
                    <CheckCircle2
                      className="h-5 w-5 text-[#22C55E]"
                      aria-hidden="true"
                    />
                    <span>Solutions &amp; Design Decisions</span>
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#94A3B8]">
                    {project.solutions.map((solution) => (
                      <li key={solution} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22C55E]"
                        />
                        <span>{solution}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </section>
          ) : null}

          {/* Performance, Outcomes & Lessons Learned */}
          {project.outcomes ||
          (project.lessonsLearned && project.lessonsLearned.length > 0) ? (
            <section
              aria-label="Outcomes and Lessons Learned"
              className="grid gap-6 md:grid-cols-2"
            >
              {project.outcomes ? (
                <div className="rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-lg font-bold text-[#F8FAFC]">
                      Performance &amp; Outcomes
                    </h2>
                    <Badge
                      variant={project.outcomes.verified ? "success" : "subtle"}
                    >
                      {project.outcomes.verified
                        ? "Verified Metrics"
                        : "Technical Outcomes"}
                    </Badge>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#94A3B8]">
                    {project.outcomes.note}
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#F8FAFC]/90">
                    {project.outcomes.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {project.lessonsLearned && project.lessonsLearned.length > 0 ? (
                <div className="rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-6">
                  <h2 className="flex items-center gap-2 text-lg font-bold text-[#F8FAFC]">
                    <Lightbulb
                      className="h-5 w-5 text-[#8B5CF6]"
                      aria-hidden="true"
                    />
                    <span>Lessons Learned</span>
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#94A3B8]">
                    {project.lessonsLearned.map((lesson) => (
                      <li key={lesson} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]"
                        />
                        <span>{lesson}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </section>
          ) : null}

          {/* Related Projects */}
          {relatedProjects.length > 0 ? (
            <section
              aria-labelledby="related-projects-heading"
              className="border-t border-[rgba(148,163,184,0.15)] pt-12"
            >
              <h2
                id="related-projects-heading"
                className="text-2xl font-bold text-[#F8FAFC]"
              >
                Related Engineering Projects
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedProjects.map((related, idx) => (
                  <ProjectCard key={related.id} project={related} index={idx} />
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </Container>
    </article>
  );
}
