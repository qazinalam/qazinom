import { Activity, ArrowUpRight, Clock, Info } from "lucide-react";
import type { GitHubPublicEvent, GitHubRepository } from "@/types/github";

interface GitHubActivityProps {
  recentlyUpdated: GitHubRepository[];
  recentEvents: GitHubPublicEvent[];
}

export function GitHubActivity({
  recentlyUpdated,
  recentEvents,
}: GitHubActivityProps) {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 text-xl font-bold text-[#F8FAFC]">
          <Activity className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />
          <span>Public Activity &amp; Recent Updates</span>
        </h3>
        <span className="font-mono text-xs text-[#94A3B8]">
          Live GitHub REST Events &amp; Push Timestamps
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recently Updated Repositories */}
        <div className="rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-6">
          <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
            Recently Updated Repositories
          </h4>
          {recentlyUpdated.length > 0 ? (
            <ul className="mt-4 space-y-3">
              {recentlyUpdated.map((repo) => (
                <li
                  key={repo.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[rgba(148,163,184,0.12)] bg-[#0D111B] px-3.5 py-2.5 text-xs"
                >
                  <div className="min-w-0">
                    <a
                      href={repo.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono font-semibold text-[#F8FAFC] hover:text-[#38BDF8]"
                    >
                      <span className="truncate">{repo.name}</span>
                      <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </a>
                    <p className="mt-0.5 text-[11px] text-[#94A3B8]">
                      {repo.language || "Repository"} · Branch {repo.defaultBranch}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[#94A3B8]">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    <span>{repo.pushedAt ? repo.pushedAt.slice(0, 10) : "N/A"}</span>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-xs text-[#94A3B8]">
              No recent repository updates returned.
            </p>
          )}
        </div>

        {/* Public Events Feed */}
        <div className="rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-6">
          <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#8B5CF6]">
            Recent Public Events (GitHub Events API)
          </h4>
          {recentEvents.length > 0 ? (
            <ul className="mt-4 space-y-3">
              {recentEvents.map((event) => (
                <li
                  key={event.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[rgba(148,163,184,0.12)] bg-[#0D111B] px-3.5 py-2.5 text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-[#F8FAFC]">{event.summary}</p>
                    <a
                      href={event.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1 font-mono text-[11px] text-[#38BDF8] hover:underline"
                    >
                      <span className="truncate">{event.repoName}</span>
                      <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-[#94A3B8]">
                    {event.createdAt ? event.createdAt.slice(0, 10) : "N/A"}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-xs leading-relaxed text-[#94A3B8]">
              No recent public events within GitHub&apos;s public events window
              (GitHub retains public event feeds for the most recent 90 days).
            </p>
          )}
        </div>
      </div>

      {/* Honest limitation note instead of fabricating a heatmap */}
      <div className="flex items-start gap-2.5 rounded-xl border border-[rgba(148,163,184,0.15)] bg-[#111827]/70 p-4 text-xs leading-relaxed text-[#94A3B8]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
        <p>
          GitHub&apos;s public REST API does not provide a complete historical
          contribution calendar heatmap without user-scoped GraphQL
          authentication, so only verified public repository metadata and live
          public events are displayed above.
        </p>
      </div>
    </div>
  );
}
