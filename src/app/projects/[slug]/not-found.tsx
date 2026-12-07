import Link from "next/link";
import { ArrowLeft, FolderSearch } from "lucide-react";

export default function ProjectNotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[#080B12] px-4 py-20">
      <div className="max-w-md rounded-2xl border border-[rgba(148,163,184,0.18)] bg-[#111827] p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#38BDF8]">
          <FolderSearch className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="mt-4 text-2xl font-bold text-[#F8FAFC]">
          Project Case Study Not Found
        </h1>
        <p className="mt-2 text-sm text-[#94A3B8]">
          The requested project slug does not match any entry in the catalog.
        </p>
        <Link
          href="/projects"
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-[#080B12] hover:bg-sky-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Browse All Projects</span>
        </Link>
      </div>
    </div>
  );
}
