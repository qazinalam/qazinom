"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[portfolio-error]", error.message);
  }, [error]);

  return (
    <div className="flex min-h-[65vh] items-center justify-center bg-[#080B12] px-4 py-20">
      <div className="max-w-md rounded-2xl border border-[rgba(148,163,184,0.18)] bg-[#111827] p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-rose-500/35 bg-rose-500/10 text-rose-400">
          <AlertTriangle className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="mt-4 text-2xl font-bold text-[#F8FAFC]">
          Something went wrong
        </h1>
        <p className="mt-2 text-sm text-[#94A3B8]">
          An unexpected rendering error occurred. You can retry loading this
          view or return home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-[#080B12] hover:bg-sky-300"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center rounded-xl border border-[rgba(148,163,184,0.2)] bg-[#0D111B] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] hover:border-[#38BDF8]/50"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
