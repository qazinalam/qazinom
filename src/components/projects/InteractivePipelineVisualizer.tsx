"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight, CheckCircle2, Info, Layers } from "lucide-react";
import type { InteractivePipelineSpec } from "@/types/project";
import { Badge } from "@/components/ui/Badge";

interface InteractivePipelineVisualizerProps {
  pipeline: InteractivePipelineSpec;
}

export function InteractivePipelineVisualizer({
  pipeline,
}: InteractivePipelineVisualizerProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeStage = pipeline.stages[selectedIndex] ?? pipeline.stages[0];

  if (!activeStage) return null;

  return (
    <div className="rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[rgba(148,163,184,0.15)] pb-4">
        <div>
          <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Interactive Pipeline Visualization</span>
          </p>
          <h3 className="mt-1 text-lg font-bold text-[#F8FAFC] sm:text-xl">
            {pipeline.title}
          </h3>
        </div>

        <Badge variant={pipeline.isIllustrative ? "warning" : "success"}>
          {pipeline.isIllustrative ? (
            <>
              <Info className="h-3 w-3" aria-hidden="true" />
              <span>Illustrative Architecture</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              <span>Verified Architecture Flow</span>
            </>
          )}
        </Badge>
      </div>

      <p className="mt-3 text-xs text-[#94A3B8]">
        Select any stage below to inspect its role, inputs, and outputs within
        the pipeline.
      </p>

      {/* Responsive Interactive Stage Flow */}
      <div className="mt-5 flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
        {pipeline.stages.map((stage, idx) => {
          const isSelected = idx === selectedIndex;

          return (
            <div
              key={stage.id}
              className="flex flex-1 flex-col items-center gap-2 lg:flex-row"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-pressed={isSelected}
                title={stage.tooltip}
                className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                  isSelected
                    ? "border-[#38BDF8] bg-[#38BDF8]/12 ring-1 ring-[#38BDF8]/40"
                    : "border-[rgba(148,163,184,0.15)] bg-[#0D111B] hover:border-[rgba(148,163,184,0.35)]"
                }`}
              >
                <span className="font-mono text-[10px] font-bold text-[#38BDF8]">
                  STEP 0{idx + 1}
                </span>
                <p className="mt-1 text-sm font-semibold text-[#F8FAFC]">
                  {stage.label}
                </p>
                <p className="mt-1 text-xs leading-snug text-[#94A3B8]">
                  {stage.role}
                </p>
              </button>

              {idx < pipeline.stages.length - 1 ? (
                <div className="flex shrink-0 items-center justify-center text-[#38BDF8]/70">
                  <ArrowRight
                    className="hidden h-4 w-4 lg:block"
                    aria-hidden="true"
                  />
                  <ArrowDown
                    className="h-4 w-4 lg:hidden"
                    aria-hidden="true"
                  />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Stage Details Inspector */}
      <div
        aria-live="polite"
        className="mt-5 rounded-xl border border-[rgba(148,163,184,0.15)] bg-[#080B12] p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
            Stage 0{selectedIndex + 1} · {activeStage.label}
          </h4>
          <span className="font-mono text-[11px] text-[#94A3B8]">
            {activeStage.role}
          </span>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-[#F8FAFC]/90">
          {activeStage.description}
        </p>

        <dl className="mt-4 grid gap-3 text-xs sm:grid-cols-2">
          <div className="rounded-lg border border-[rgba(148,163,184,0.12)] bg-[#111827] p-3">
            <dt className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
              Input
            </dt>
            <dd className="mt-1 font-medium text-[#F8FAFC]">
              {activeStage.input}
            </dd>
          </div>
          <div className="rounded-lg border border-[rgba(148,163,184,0.12)] bg-[#111827] p-3">
            <dt className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
              Output
            </dt>
            <dd className="mt-1 font-medium text-[#F8FAFC]">
              {activeStage.output}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
