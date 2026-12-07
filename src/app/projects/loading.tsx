export default function ProjectsLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading projects catalog"
      className="mx-auto max-w-7xl space-y-8 bg-[#080B12] px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="h-10 w-64 animate-pulse rounded-lg bg-[#111827]" />
      <div className="h-12 w-full max-w-xl animate-pulse rounded-xl bg-[#111827]" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="h-64 animate-pulse rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827]" />
        <div className="h-64 animate-pulse rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827]" />
        <div className="h-64 animate-pulse rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827]" />
      </div>
    </div>
  );
}
