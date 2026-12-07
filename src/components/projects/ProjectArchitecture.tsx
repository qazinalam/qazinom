"use client";

import { useEffect, useId, useState } from "react";
import { ArrowRight, GitBranch, Info } from "lucide-react";
import type { ProjectArchitectureSpec } from "@/types/project";
import { Badge } from "@/components/ui/Badge";

interface ProjectArchitectureProps {
  architecture: ProjectArchitectureSpec;
}

let mermaidInitialized = false;

export function ProjectArchitecture({ architecture }: ProjectArchitectureProps) {
  const rawId = useId();
  const safeId = `mermaid-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [svgMarkup, setSvgMarkup] = useState<string>("");
  const [renderFailed, setRenderFailed] = useState(false);

  useEffect(() => {
    let active = true;

    async function renderDiagram() {
      try {
        const { default: mermaid } = await import("mermaid");
        if (!active) return;

        if (!mermaidInitialized) {
          mermaid.initialize({
            startOnLoad: false,
            theme: "dark",
            securityLevel: "strict",
            themeVariables: {
              darkMode: true,
              background: "#0D111B",
              primaryColor: "#151C2B",
              primaryTextColor: "#F8FAFC",
              primaryBorderColor: "#38BDF8",
              lineColor: "#38BDF8",
              secondaryColor: "#111827",
              tertiaryColor: "#080B12",
              fontFamily: "Inter, system-ui, sans-serif",
            },
          });
          mermaidInitialized = true;
        }

        const { svg } = await mermaid.render(safeId, architecture.mermaidDiagram);
        if (active) {
          setSvgMarkup(svg);
          setRenderFailed(false);
        }
      } catch {
        if (active) {
          setRenderFailed(true);
        }
      }
    }

    renderDiagram();
    return () => {
      active = false;
    };
  }, [architecture.mermaidDiagram, safeId]);

  return (
    <figure className="rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[rgba(148,163,184,0.15)] pb-4">
        <div>
          <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
            <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
            <span>System Architecture &amp; Data Flow</span>
          </p>
          <h3 className="mt-1 text-lg font-bold text-[#F8FAFC] sm:text-xl">
            {architecture.title}
          </h3>
        </div>

        {architecture.isConceptual ? (
          <Badge variant="accent">
            <Info className="h-3 w-3" aria-hidden="true" />
            <span>Reference Architecture</span>
          </Badge>
        ) : (
          <Badge variant="success">Documented Architecture</Badge>
        )}
      </div>

      {/* Rendered Mermaid Diagram */}
      <div className="mt-5 overflow-x-auto rounded-xl border border-[rgba(148,163,184,0.15)] bg-[#0D111B] p-4 sm:p-6">
        {svgMarkup && !renderFailed ? (
          <div
            role="img"
            aria-label={`${architecture.title} Mermaid diagram`}
            className="flex min-w-[520px] justify-center [&_svg]:h-auto [&_svg]:max-w-full"
            dangerouslySetInnerHTML={{ __html: svgMarkup }}
          />
        ) : (
          <div className="py-4">
            <p className="font-mono text-xs text-[#94A3B8]">
              Structured Pipeline Flow:
            </p>
            <ol className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#F8FAFC]">
              {architecture.dataFlow.map((step, idx) => (
                <li key={step} className="flex items-center gap-2">
                  <span className="rounded-lg border border-[#38BDF8]/35 bg-[#111827] px-3 py-1.5 font-medium">
                    {step}
                  </span>
                  {idx < architecture.dataFlow.length - 1 ? (
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[#38BDF8]"
                      aria-hidden="true"
                    />
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>

      {/* Accessible Textual Data Flow Breakdown */}
      {architecture.dataFlow.length > 0 ? (
        <div className="mt-5 rounded-xl border border-[rgba(148,163,184,0.15)] bg-[#080B12] p-4">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
            Data Flow Stages
          </p>
          <ol className="mt-2.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {architecture.dataFlow.map((stage, index) => (
              <li
                key={stage}
                className="flex items-start gap-2.5 rounded-lg border border-[rgba(148,163,184,0.12)] bg-[#111827]/70 px-3 py-2 text-xs text-[#F8FAFC]"
              >
                <span className="font-mono font-bold text-[#38BDF8]">
                  0{index + 1}
                </span>
                <span>{stage}</span>
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      <figcaption className="mt-3.5 text-xs leading-relaxed text-[#94A3B8]">
        {architecture.summary}
      </figcaption>
    </figure>
  );
}
