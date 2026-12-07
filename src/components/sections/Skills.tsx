"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Layers,
  Server,
  Workflow,
  Wrench,
} from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/skills";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechnologyTag } from "@/components/ui/TechnologyTag";

const CATEGORY_ICONS = {
  programming: Code2,
  "big-data": Server,
  cloud: Cloud,
  orchestration: Workflow,
  databases: Database,
  devops: Wrench,
  analytics: BarChart3,
  concepts: Layers,
  aiml: BrainCircuit,
} as const;

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[rgba(148,163,184,0.15)] bg-[#080B12] py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="skills-heading"
          eyebrow="03 // TECHNICAL SKILLS"
          title="Engineering Stack & Core Competencies"
          description="Capabilities backed directly by production resume history and documented engineering projects—organized for fast technical evaluation."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon =
              CATEGORY_ICONS[category.id as keyof typeof CATEGORY_ICONS] ?? Code2;

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                className="flex flex-col justify-between rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-6 transition-colors hover:border-[#38BDF8]/40"
              >
                <div>
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#38BDF8]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[#F8FAFC]">
                        {category.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#94A3B8]">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <TechnologyTag key={skill} label={skill} />
                    ))}
                  </div>
                </div>

                <p className="mt-5 border-t border-[rgba(148,163,184,0.12)] pt-3 font-mono text-[10px] text-[#94A3B8]">
                  Source: {category.source}
                </p>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
