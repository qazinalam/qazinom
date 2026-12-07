import Image from "next/image";
import {
  ArrowRight,
  Cloud,
  Cpu,
  Database,
  Download,
  Mail,
  Workflow,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { Container } from "@/components/layout/Container";
import { SocialLinks } from "@/components/ui/SocialLinks";

const TOPOLOGY_NODES = [
  {
    id: "ingest",
    stage: "INGESTION & CDC",
    title: "Kafka · Debezium · S3",
    icon: Workflow,
    accent: "text-[#38BDF8] border-[#38BDF8]/35 bg-[#38BDF8]/10",
  },
  {
    id: "compute",
    stage: "DISTRIBUTED COMPUTE",
    title: "Spark · PySpark · Databricks",
    icon: Cpu,
    accent: "text-[#8B5CF6] border-[#8B5CF6]/35 bg-[#8B5CF6]/10",
  },
  {
    id: "storage",
    stage: "LAKEHOUSE & DQ",
    title: "Delta Lake · Snowflake · SQL",
    icon: Database,
    accent: "text-[#22C55E] border-[#22C55E]/35 bg-[#22C55E]/10",
  },
  {
    id: "cloud-ai",
    stage: "CLOUD & AI SYSTEMS",
    title: "AWS · Azure · Airflow · ML",
    icon: Cloud,
    accent: "text-[#38BDF8] border-[#38BDF8]/35 bg-[#38BDF8]/10",
  },
];

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative border-b border-[rgba(148,163,184,0.15)] bg-[#080B12]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-engineering-grid opacity-55"
      />

      <Container className="relative py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h1
              id="hero-heading"
              tabIndex={-1}
              className="text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-6xl lg:text-[4rem] lg:leading-[1.08]"
            >
              {PROFILE.name}
            </h1>

            <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-sm font-medium tracking-tight text-[#94A3B8] sm:text-base">
              <span className="text-[#38BDF8]">Data Engineer</span>
              <span aria-hidden="true" className="text-slate-600">
                |
              </span>
              <span className="text-[#F8FAFC]">Data Platform Engineer</span>
              <span aria-hidden="true" className="text-slate-600">
                |
              </span>
              <span className="text-[#8B5CF6]">AI Engineer</span>
              <span aria-hidden="true" className="text-slate-600">
                |
              </span>
              <span className="text-[#38BDF8]">Data Scientist</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span className="uppercase tracking-wider text-[#F8FAFC]">
                INDIA
              </span>
            </p>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#94A3B8] sm:text-xl">
              Building{" "}
              <span className="font-medium text-[#38BDF8]">
                scalable data platforms
              </span>
              ,{" "}
              <span className="font-medium text-[#F8FAFC]">
                cloud-native pipelines
              </span>
              , and{" "}
              <span className="font-medium text-[#8B5CF6]">
                AI-powered engineering solutions
              </span>
              .
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#38BDF8] px-5 py-3 text-sm font-semibold text-[#080B12] transition-colors hover:bg-sky-300"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[rgba(148,163,184,0.25)] bg-[#111827] px-5 py-3 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/50 hover:bg-[#151C2B]"
              >
                <Mail className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                <span>Contact Me</span>
              </a>

              <a
                href={PROFILE.resumeUrl}
                download="Qazi-Noman-Alam-Data-Engineer.pdf"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[rgba(148,163,184,0.18)] bg-[#0D111B] px-4 py-3 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/45 hover:text-[#38BDF8]"
              >
                <Download className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            <div className="mt-8 border-t border-[rgba(148,163,184,0.15)] pt-6">
              <SocialLinks />
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-2xl border border-[rgba(148,163,184,0.2)] bg-[#111827] p-2.5 shadow-xl lg:max-w-[320px]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#0D111B]">
                <Image
                  src="/images/qazi-noman-alam.jpg"
                  alt="Qazi Noman Alam, Data Engineer"
                  width={682}
                  height={1024}
                  priority
                  sizes="(max-width: 1024px) 280px, 300px"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-4">
              <div className="mb-3 flex items-center justify-between border-b border-[rgba(148,163,184,0.15)] pb-2.5">
                <span className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F8FAFC]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[#22C55E]"
                  />
                  <span>Core Stack</span>
                </span>
                <a
                  href="#projects"
                  className="font-mono text-[11px] text-[#38BDF8] hover:underline"
                >
                  13 Projects →
                </a>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {TOPOLOGY_NODES.map((node) => {
                  const Icon = node.icon;
                  return (
                    <div
                      key={node.id}
                      className="rounded-xl border border-[rgba(148,163,184,0.15)] bg-[#0D111B] p-2.5"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border ${node.accent}`}
                        >
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <p className="font-mono text-[10px] font-semibold tracking-wider text-[#94A3B8]">
                          {node.stage}
                        </p>
                      </div>
                      <p className="mt-1.5 text-xs font-semibold text-[#F8FAFC]">
                        {node.title}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
