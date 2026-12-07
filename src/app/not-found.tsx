import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="flex min-h-[65vh] items-center justify-center bg-[#080B12] px-4 py-20">
      <div className="max-w-md rounded-2xl border border-[rgba(148,163,184,0.18)] bg-[#111827] p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#38BDF8]">
          <Compass className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
          404 {"//"} ROUTE NOT FOUND
        </p>
        <h1 className="mt-2 text-2xl font-bold text-[#F8FAFC]">
          Page Not Found
        </h1>
        <p className="mt-2 text-sm text-[#94A3B8]">
          The page you requested does not exist or may have moved.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-[#080B12] hover:bg-sky-300"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back Home</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center rounded-xl border border-[rgba(148,163,184,0.2)] bg-[#0D111B] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] hover:border-[#38BDF8]/50"
          >
            View Projects
          </Link>
        </div>
      </div>
    </div>
  );
}
