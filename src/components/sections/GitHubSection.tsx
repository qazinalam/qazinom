import { Suspense } from "react";
import { connection } from "next/server";
import { AlertTriangle, ArrowUpRight, Info } from "lucide-react";
import { getGitHubIntegrationData } from "@/lib/github";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GitHubProfile } from "@/components/github/GitHubProfile";
import { GitHubRepositories } from "@/components/github/GitHubRepositories";
import { GitHubActivity } from "@/components/github/GitHubActivity";
import { GitHubIcon } from "@/components/ui/BrandIcons";

function GitHubLoadingSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading GitHub profile and repositories"
      className="space-y-6"
    >
      <div className="h-36 animate-pulse rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827]" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="h-36 animate-pulse rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827]" />
        <div className="h-36 animate-pulse rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827]" />
        <div className="h-36 animate-pulse rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827]" />
      </div>
    </div>
  );
}

async function GitHubIntegrationContent() {
  await connection();
  const data = await getGitHubIntegrationData();

  if (data.status === "ok" && data.profile) {
    return (
      <div className="space-y-10">
        <GitHubProfile profile={data.profile} languages={data.languages} />
        <GitHubRepositories repositories={data.repositories} />
        <GitHubActivity
          recentlyUpdated={data.recentlyUpdated}
          recentEvents={data.recentEvents}
        />
      </div>
    );
  }

  if (data.fallback) {
    return (
      <div className="space-y-8">
        <div
          role="status"
          className="flex flex-col gap-3 rounded-xl border border-[rgba(148,163,184,0.18)] bg-[#111827] px-4 py-3 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between"
        >
          <span className="inline-flex items-start gap-2">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]"
              aria-hidden="true"
            />
            <span>
              {data.errorMessage} Showing verified public repository snapshot
              captured on {data.fallback.capturedAt}.
            </span>
          </span>
          <a
            href={data.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-[#38BDF8] hover:underline"
          >
            <span>Open github.com/{data.username}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <GitHubProfile
          profile={data.fallback.profile}
          languages={data.fallback.languages}
          isSnapshot
          snapshotDate={data.fallback.capturedAt}
        />
        <GitHubRepositories repositories={data.fallback.repositories} />
        <GitHubActivity
          recentlyUpdated={data.fallback.recentlyUpdated}
          recentEvents={data.fallback.recentEvents}
        />
      </div>
    );
  }

  return (
    <div
      role="status"
      className="rounded-2xl border border-amber-400/35 bg-[#111827] p-6 sm:p-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3">
          <AlertTriangle
            className="mt-0.5 h-5 w-5 shrink-0 text-amber-300"
            aria-hidden="true"
          />
          <div>
            <h3 className="text-base font-bold text-[#F8FAFC]">
              {data.status === "rate-limited"
                ? "GitHub Public API Rate Limit Reached"
                : "GitHub Data Temporarily Unavailable"}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
              {data.errorMessage}
            </p>
            {data.rateLimitReset ? (
              <p className="mt-1 font-mono text-xs text-[#94A3B8]">
                Rate limit window resets at: {data.rateLimitReset}
              </p>
            ) : null}
          </div>
        </div>

        <a
          href={data.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-[#38BDF8] px-4 py-2 text-xs font-semibold text-[#080B12] hover:bg-sky-300"
        >
          <GitHubIcon className="h-4 w-4" />
          <span>Open github.com/{data.username}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

export function GitHubSection() {
  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="offscreen-section border-b border-[rgba(148,163,184,0.15)] bg-[#080B12] py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          id="github-heading"
          eyebrow="05 // OPEN SOURCE & GITHUB"
          title="GitHub Profile, Repositories & Public Activity"
          description="Server-side integration with GitHub's public REST API showing public repositories, primary languages, stars, forks, and recent public activity."
        />

        <div className="mt-10">
          <Suspense fallback={<GitHubLoadingSkeleton />}>
            <GitHubIntegrationContent />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
