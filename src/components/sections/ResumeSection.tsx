import { Download, ExternalLink, FileText, Info } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";

export function ResumeSection() {
  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="border-b border-[rgba(148,163,184,0.15)] bg-[#0D111B] py-16 sm:py-20"
    >
      <Container>
        <div className="rounded-3xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-6 sm:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="accent">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>CURRICULUM VITAE</span>
                </Badge>
                <Badge variant="subtle">PDF Document</Badge>
              </div>

              <h2
                id="resume-heading"
                className="text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl"
              >
                Download or View Resume
              </h2>

              <p className="text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                Access the structured Data Engineer resume covering Cogrion,
                Okoders, Azure Databricks / AWS lakehouse engineering, verified
                technical skills, education, and certifications.
              </p>

              <p className="inline-flex items-start gap-2 rounded-xl border border-[rgba(148,163,184,0.15)] bg-[#0D111B] px-3.5 py-2.5 text-xs text-[#94A3B8]">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]"
                  aria-hidden="true"
                />
                <span>
                  Current file at{" "}
                  <code className="font-mono text-[#F8FAFC]">
                    public{PROFILE.resumeUrl}
                  </code>{" "}
                  is a documented placeholder summary until replaced with your
                  final exported PDF.
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={PROFILE.resumeUrl}
                download="Qazi-Noman-Alam-Data-Engineer.pdf"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#38BDF8] px-5 py-3 text-sm font-semibold text-[#080B12] transition-colors hover:bg-sky-300"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[rgba(148,163,184,0.22)] bg-[#0D111B] px-5 py-3 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/50 hover:text-[#38BDF8]"
              >
                <ExternalLink className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                <span>View Resume</span>
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
