import type { GitHubRepository } from "@/types/github";
import { GitHubRepositoryCard } from "@/components/github/GitHubRepositoryCard";

interface GitHubRepositoriesProps {
  repositories: GitHubRepository[];
}

export function GitHubRepositories({ repositories }: GitHubRepositoriesProps) {
  if (repositories.length === 0) {
    return (
      <div className="rounded-2xl border border-[rgba(148,163,184,0.15)] bg-[#111827] p-8 text-center">
        <p className="text-sm font-medium text-[#F8FAFC]">
          No public source repositories returned for this account.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-bold text-[#F8FAFC]">
          Public Repositories ({repositories.length})
        </h3>
        <span className="font-mono text-xs text-[#94A3B8]">
          Sorted by latest update · Public owner repositories only
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {repositories.map((repo) => (
          <GitHubRepositoryCard key={repo.id} repo={repo} />
        ))}
      </div>
    </div>
  );
}
