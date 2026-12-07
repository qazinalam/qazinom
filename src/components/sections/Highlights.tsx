"use client";

import { motion } from "framer-motion";
import { ENGINEERING_HIGHLIGHTS } from "@/data/profile";
import { Container } from "@/components/layout/Container";

export function Highlights() {
  return (
    <section
      aria-label="Engineering Highlights"
      className="border-b border-[rgba(148,163,184,0.15)] bg-[#0D111B] py-12"
    >
      <Container>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {ENGINEERING_HIGHLIGHTS.map((metric, idx) => (
            <motion.article
              key={metric.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-5 transition-colors hover:border-[#38BDF8]/40"
            >
              <p className="font-heading text-3xl font-bold tracking-tight text-[#38BDF8]">
                {metric.value}
              </p>
              <h2 className="mt-1.5 text-sm font-semibold text-[#F8FAFC]">
                {metric.label}
              </h2>
              <p className="mt-1 text-xs leading-snug text-[#94A3B8]">
                {metric.context}
              </p>
              <p className="mt-2.5 font-mono text-[10px] text-slate-400">
                Source: {metric.source}
              </p>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
