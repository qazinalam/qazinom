import { ArrowUpRight, GitFork, Star } from "lucide-react";
import type { GitHubRepository } from "@/types/github";
import { TechnologyTag } from "@/components/ui/TechnologyTag";

interface GitHubRepositoryCardProps {
  repo: GitHubRepository;
}

export function GitHubRepositoryCard({ repo }: GitHubRepositoryCardProps) {
  const pushedDate = repo.pushedAt ? repo.pushedAt.slice(0, 10) : "N/A";

  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-5 transition-colors hover:border-[#38BDF8]/45 hover:bg-[#151C2B]">
      <div>
        <div className="flex items-start justify-between gap-3">
          <h4 className="font-mono text-sm font-bold text-[#F8FAFC]">
            <a
              href={repo.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#38BDF8]"
            >
              <span>{repo.name}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </h4>

          {repo.language ? (
            <span className="shrink-0 rounded-md border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2 py-0.5 font-mono text-[11px] text-[#38BDF8]">
              {repo.language}
            </span>
          ) : null}
        </div>

        <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
          {repo.description || "No repository description provided on GitHub."}
        </p>

        {repo.topics.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {repo.topics.slice(0, 4).map((topic) => (
              <TechnologyTag key={topic} label={topic} />
            ))}
          </div>
        ) : null}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[rgba(148,163,184,0.12)] pt-3 font-mono text-[11px] text-[#94A3B8]">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1" title="Stars">
            <Star className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            <span>{repo.stargazersCount}</span>
          </span>
          <span className="inline-flex items-center gap-1" title="Forks">
            <GitFork className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
            <span>{repo.forksCount}</span>
          </span>
        </div>
        <span>Updated {pushedDate}</span>
      </div>
    </article>
  );
}
