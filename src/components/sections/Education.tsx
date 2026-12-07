"use client";

import { motion } from "framer-motion";
import { Calendar, GraduationCap } from "lucide-react";
import { EDUCATION_LIST } from "@/data/education";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-[rgba(148,163,184,0.15)] bg-[#080B12] py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="education-heading"
          eyebrow="05 // EDUCATION"
          title="Academic Foundation"
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {EDUCATION_LIST.map((edu) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35 }}
              className="rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-6 transition-colors hover:border-[#38BDF8]/40 sm:p-7"
            >
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#38BDF8]">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-bold text-[#F8FAFC]">
                    {edu.degree} – {edu.field}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#38BDF8]">
                    {edu.institution}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-[#94A3B8]">
                    <Calendar className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                    <span>{edu.period}</span>
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
