import { ArrowUpRight, Calendar, Code2, FolderGit2, MapPin, Users } from "lucide-react";
import type { GitHubUserProfile } from "@/types/github";
import { Badge } from "@/components/ui/Badge";
import { GitHubIcon } from "@/components/ui/BrandIcons";

interface GitHubProfileProps {
  profile: GitHubUserProfile;
  languages: Array<{ name: string; count: number }>;
  isSnapshot?: boolean;
  snapshotDate?: string;
}

export function GitHubProfile({
  profile,
  languages,
  isSnapshot = false,
  snapshotDate,
}: GitHubProfileProps) {
  const joinedDate = profile.createdAt ? profile.createdAt.slice(0, 10) : "N/A";

  return (
    <div className="rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-6 sm:p-7">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#38BDF8]/40 bg-[#0D111B] text-[#38BDF8]">
              <GitHubIcon className="h-5 w-5" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-xl font-bold text-[#F8FAFC]">
                  {profile.name}
                </h3>
                <Badge variant={isSnapshot ? "subtle" : "success"}>
                  {isSnapshot
                    ? `Verified Public Snapshot (${snapshotDate ?? "2026-12-07"})`
                    : "Live GitHub REST API"}
                </Badge>
              </div>
              <p className="font-mono text-xs text-[#94A3B8]">
                @{profile.login}
              </p>
            </div>
          </div>

          {profile.bio ? (
            <p className="max-w-2xl text-sm text-[#94A3B8]">{profile.bio}</p>
          ) : null}

          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[#94A3B8]">
            {profile.location ? (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                <span>{profile.location}</span>
              </span>
            ) : null}
            <span className="inline-flex items-center gap-1.5 font-mono">
              <Calendar className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              <span>Joined {joinedDate}</span>
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-xl border border-[rgba(148,163,184,0.15)] bg-[#0D111B] px-4 py-2.5 text-center">
            <p className="flex items-center justify-center gap-1.5 font-heading text-xl font-bold text-[#F8FAFC]">
              <FolderGit2 className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
              <span>{profile.publicRepos}</span>
            </p>
            <p className="text-[11px] text-[#94A3B8]">Public Repos</p>
          </div>

          <div className="rounded-xl border border-[rgba(148,163,184,0.15)] bg-[#0D111B] px-4 py-2.5 text-center">
            <p className="flex items-center justify-center gap-1.5 font-heading text-xl font-bold text-[#F8FAFC]">
              <Users className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
              <span>{profile.followers}</span>
            </p>
            <p className="text-[11px] text-[#94A3B8]">Followers</p>
          </div>

          <a
            href={profile.htmlUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#38BDF8] px-4 py-2 text-xs font-semibold text-[#080B12] transition-colors hover:bg-sky-300"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>Open GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {languages.length > 0 ? (
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[rgba(148,163,184,0.15)] pt-4">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#94A3B8]">
            <Code2 className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
            <span>Primary Languages:</span>
          </span>
          {languages.map((lang) => (
            <span
              key={lang.name}
              className="rounded-md border border-[rgba(148,163,184,0.15)] bg-[#080B12] px-2.5 py-1 font-mono text-xs text-[#F8FAFC]"
            >
              {lang.name} ({lang.count})
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
