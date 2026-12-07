"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { CERTIFICATIONS_LIST } from "@/data/certifications";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";

export function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="offscreen-section border-b border-[rgba(148,163,184,0.15)] bg-[#0D111B] py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="certifications-heading"
          eyebrow="06 // CERTIFICATIONS"
          title="Verified Credentials & Certifications"
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATIONS_LIST.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="flex flex-col justify-between rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-6 transition-colors hover:border-[#38BDF8]/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 text-[#8B5CF6]">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <Badge variant="subtle">{cert.year}</Badge>
                </div>

                <h3 className="mt-4 text-base font-bold text-[#F8FAFC]">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-[#94A3B8]">{cert.issuer}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
