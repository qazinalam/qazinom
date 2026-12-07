"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Star,
} from "lucide-react";
import type { Project } from "@/types/project";
import { Badge } from "@/components/ui/Badge";
import { TechnologyTag } from "@/components/ui/TechnologyTag";
import { GitHubIcon } from "@/components/ui/BrandIcons";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const isVerified = project.verificationStatus === "Verified";

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.24) }}
      className="group flex h-full flex-col justify-between rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-6 transition-all hover:border-[#38BDF8]/45 hover:bg-[#151C2B]"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant="success">
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              <span>Verified</span>
            </Badge>

            {project.featured && isVerified ? (
              <Badge variant="accent">
                <Star className="h-3 w-3" aria-hidden="true" />
                <span>Featured</span>
              </Badge>
            ) : null}
          </div>

          <span className="font-mono text-[11px] text-[#94A3B8]">
            {project.category}
          </span>
        </div>

        <h3 className="mt-4 text-lg font-bold tracking-tight text-[#F8FAFC] transition-colors group-hover:text-[#38BDF8]">
          <Link href={`/projects/${project.slug}`} className="focus:outline-none">
            {project.title}
          </Link>
        </h3>

        <p className="mt-1 font-mono text-[11px] text-[#94A3B8]">
          {project.source} · {project.status}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
          {project.shortDescription}
        </p>

        {project.technologies.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 6).map((tech) => (
              <TechnologyTag key={tech} label={tech} />
            ))}
            {project.technologies.length > 6 ? (
              <span className="inline-flex items-center rounded-md border border-[rgba(148,163,184,0.15)] bg-[#0D111B] px-2 py-1 font-mono text-[11px] text-[#94A3B8]">
                +{project.technologies.length - 6}
              </span>
            ) : null}
          </div>
        ) : (
          <p className="mt-4 font-mono text-[11px] text-[#94A3B8]">
            Core AI &amp; voice search workflow
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(148,163,184,0.15)] pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-3.5 py-1.5 text-xs font-semibold text-[#38BDF8] transition-colors hover:bg-[#38BDF8]/20"
        >
          <span>View Case Study</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>

        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[rgba(148,163,184,0.18)] bg-[#0D111B] px-3 py-1.5 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/50"
          >
            <GitHubIcon className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
          </a>
        ) : (
          <span className="font-mono text-[11px] text-[#94A3B8]">
            {project.source === "Resume" ? "Resume-Backed" : "Verified Project"}
          </span>
        )}
      </div>
    </motion.article>
  );
}
