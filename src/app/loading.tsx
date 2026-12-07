export default function Loading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page content"
      className="mx-auto max-w-7xl space-y-8 bg-[#080B12] px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="h-8 w-48 animate-pulse rounded-lg bg-[#111827]" />
      <div className="h-14 w-3/4 animate-pulse rounded-xl bg-[#111827]" />
      <div className="grid gap-6 md:grid-cols-3">
        <div className="h-56 animate-pulse rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827]" />
        <div className="h-56 animate-pulse rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827]" />
        <div className="h-56 animate-pulse rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827]" />
      </div>
    </div>
  );
}
