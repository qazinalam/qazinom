"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { EXPERIENCE_LIST } from "@/data/experience";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { TechnologyTag } from "@/components/ui/TechnologyTag";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[rgba(148,163,184,0.15)] bg-[#0D111B] py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="experience-heading"
          eyebrow="02 // PROFESSIONAL EXPERIENCE"
          title="Production Data Engineering Track Record"
          description="2.5+ years of verified industry experience building cloud migrations, Databricks lakehouse pipelines, streaming ingestion, and reliable analytical platforms."
        />

        <ol className="relative mt-12 space-y-8 border-l border-[rgba(148,163,184,0.2)] pl-6 sm:pl-8">
          {EXPERIENCE_LIST.map((entry, idx) => (
            <motion.li
              key={entry.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative"
            >
              <span
                aria-hidden="true"
                className={`absolute -left-[31px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 bg-[#0D111B] sm:-left-[39px] ${
                  idx === 0 ? "border-[#22C55E]" : "border-[#38BDF8]"
                }`}
              />

              <article className="rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-6 transition-colors hover:border-[#38BDF8]/40 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[rgba(148,163,184,0.15)] pb-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                        {entry.designation}
                      </h3>
                      {idx === 0 ? (
                        <Badge variant="success">Current Role</Badge>
                      ) : null}
                    </div>
                    <p className="mt-1.5 flex items-center gap-2 text-base font-semibold text-[#38BDF8]">
                      <Briefcase className="h-4 w-4" aria-hidden="true" />
                      <span>{entry.company}</span>
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-1 text-xs text-[#94A3B8] sm:items-end">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[#F8FAFC]">
                      <Calendar className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                      <span>{entry.period}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                      <span>{entry.location}</span>
                    </span>
                  </div>
                </div>

                <ul className="mt-5 grid gap-2.5 text-sm leading-relaxed text-[#94A3B8] sm:grid-cols-2 sm:gap-x-8">
                  {entry.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[rgba(148,163,184,0.15)] pt-5">
                  {entry.technologies.map((tech) => (
                    <TechnologyTag key={tech} label={tech} />
                  ))}
                </div>
              </article>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
