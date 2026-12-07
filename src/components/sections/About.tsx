"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Cloud, Database } from "lucide-react";
import { ABOUT_PILLARS, PROFILE } from "@/data/profile";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechnologyTag } from "@/components/ui/TechnologyTag";

const PILLAR_ICONS = {
  "data-engineering": Database,
  "cloud-distributed": Cloud,
  "ai-innovation": BrainCircuit,
} as const;

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[rgba(148,163,184,0.15)] bg-[#080B12] py-20 sm:py-24"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="about-heading"
              eyebrow="01 // ABOUT ME"
              title="Building Systems That Scale."
            />

            <p className="mt-5 text-base leading-relaxed text-[#F8FAFC]/90">
              {PROFILE.summary}
            </p>

            <div className="mt-6 rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-5">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
                Core Engineering Focus
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#94A3B8]">
                <li>
                  • Production ETL/ELT pipelines, batch &amp; real-time ingestion
                </li>
                <li>
                  • Spark performance optimization (skew, memory, Z-ORDER, compaction)
                </li>
                <li>
                  • Data quality, source-to-target reconciliation &amp; 99% pipeline SLA
                </li>
                <li>
                  • Backend APIs and applied AI/ML &amp; vector retrieval workflows
                </li>
              </ul>
            </div>
          </div>

          <div className="grid gap-5 lg:col-span-7">
            {ABOUT_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.id];
              return (
                <motion.article
                  key={pillar.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-6 transition-colors hover:border-[#38BDF8]/40"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#38BDF8]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-[#F8FAFC]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                        {pillar.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {pillar.focusTags.map((tag) => (
                          <TechnologyTag key={tag} label={tag} />
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
